/* Unit II — Chapter 2: Waves */
window.BOOK_CHAPTERS = window.BOOK_CHAPTERS || {};
window.BOOK_CHAPTERS.ch2 = { html: String.raw`
<header class="chapter-open"><p class="chapter-number">Chapter 2</p><h1>Waves and Vibrations</h1>
<p><em>Source: Giasuddin, Chapters 1, 3–6. Fourier’s theorem (§2.6) is not in that file and is written from general knowledge.</em></p></header>

<section class="book-section" id="sec-2-1"><h2>2.1 Simple Harmonic Motion</h2>
<p>A motion that repeats at equal intervals is periodic. It is simple harmonic if the restoring force is proportional to the displacement and directed towards the mean position.</p>
$$F=-ky$$
<p>Newton’s second law gives the differential equation, with $\omega^2=k/m$:</p>
$$\frac{d^2y}{dt^2}+\omega^2y=0$$
<h3>Solution</h3>
<p>Multiply by $2\,dy/dt$ and integrate. The velocity vanishes at the amplitude $y=a$:</p>
$$\left(\frac{dy}{dt}\right)^2=\omega^2(a^2-y^2)$$
<p>Separate the variables and integrate again:</p>
$$\int\frac{dy}{\sqrt{a^2-y^2}}=\int\omega\,dt$$
$$y=a\sin(\omega t+\phi)$$
<p>Here $\omega t+\phi$ is the phase and $\phi$ is the epoch.</p>
$$v=\pm\omega\sqrt{a^2-y^2},\qquad \text{acceleration}=-\omega^2y$$
$$T=\frac{2\pi}{\omega}=2\pi\sqrt{\frac mk},\qquad n=\frac1T$$
<h3>Energy</h3>
$$K=\tfrac12m\omega^2(a^2-y^2),\qquad U=\tfrac12m\omega^2y^2$$
$$E=K+U=\tfrac12m\omega^2a^2$$
<p>Over one period the averages of $K$ and $U$ are equal, each $E/2$.</p>
<h3>Examples of SHM</h3>
<table><thead><tr><th>System</th><th>Period</th></tr></thead><tbody>
<tr><td>Mass on a spring</td><td>$2\pi\sqrt{m/k}$</td></tr>
<tr><td>Simple pendulum (small swings)</td><td>$2\pi\sqrt{l/g}$</td></tr>
<tr><td>Torsion pendulum</td><td>$2\pi\sqrt{I/C}$</td></tr>
<tr><td>Two masses joined by a spring</td><td>$2\pi\sqrt{\mu/k}$, $\mu=\dfrac{m_1m_2}{m_1+m_2}$</td></tr>
</tbody></table>
<h3>Phase and epoch</h3>
<p>The epoch $\phi$ depends on when timing starts.</p>
<table><thead><tr><th>At t = 0 the particle is</th><th>Motion</th></tr></thead><tbody>
<tr><td>at the mean position, moving in the positive direction</td><td>$y=a\sin\omega t$</td></tr>
<tr><td>at the positive extreme</td><td>$y=a\cos\omega t$</td></tr></tbody></table>
<p>The general solution can also be written</p>
$$y=A\sin\omega t+B\cos\omega t,\qquad a=\sqrt{A^2+B^2},\qquad\tan\phi=\frac BA$$
<h3>Average energies</h3>
<p>Average the potential energy over one period:</p>
$$\bar U=\frac1T\int_0^T\tfrac12m\omega^2a^2\sin^2(\omega t+\phi)\,dt$$
<p>Use $\sin^2x=\tfrac12(1-\cos2x)$. The cosine averages to zero:</p>
$$\bar U=\tfrac14m\omega^2a^2$$
<p>The same steps with $\cos^2$ give</p>
$$\bar K=\tfrac14m\omega^2a^2=\tfrac12E$$
<h3>Mass on a vertical spring</h3>
<p>At equilibrium the spring is stretched by $l$, where $kl=mg$. Displace it a further $y$ downward:</p>
$$m\ddot y=mg-k(l+y)=-ky$$
$$T=2\pi\sqrt{\frac mk}=2\pi\sqrt{\frac lg}$$
<h3>Simple pendulum</h3>
<p>The restoring force along the arc $s=l\theta$ is $mg\sin\theta$:</p>
$$ml\ddot\theta=-mg\sin\theta$$
<p>For small angles $\sin\theta\approx\theta$:</p>
$$\ddot\theta+\frac gl\theta=0,\qquad T=2\pi\sqrt{\frac lg}$$
<h3>Torsion pendulum</h3>
<p>A wire twisted through $\theta$ exerts a restoring couple $-C\theta$:</p>
$$I\ddot\theta=-C\theta,\qquad T=2\pi\sqrt{\frac IC}$$
<h3>LC circuit</h3>
<p>The voltages across the inductor and capacitor add to zero:</p>
$$L\ddot q+\frac qC=0,\qquad\omega=\frac1{\sqrt{LC}}$$
<h3>Two-body oscillator</h3>
<p>Let $x$ be the extension of the spring joining $m_1$ and $m_2$. Each acceleration is the spring force divided by the mass, so</p>
$$\ddot x=-kx\left(\frac1{m_1}+\frac1{m_2}\right)$$
$$\mu\ddot x=-kx,\qquad\omega=\sqrt{\frac k\mu}$$
<h3>Link with circular motion</h3>
<p>A point moves on a circle of radius $a$ with constant angular speed $\omega$. Its projection on a diameter is $y=a\sin(\omega t+\phi)$, which is SHM.</p>
<details class="env example" open><summary>Example 2.1</summary>
<p>A 0.50 kg mass on a spring with $k=200$ N/m has amplitude 0.040 m.</p>
<p>$\omega=\sqrt{200/0.50}=20$ rad/s</p><p>$v_{\max}=\omega a=0.80$ m/s</p><p>$E=\tfrac12ka^2=0.16$ J</p></details><details class="env example" open><summary>Example 2.2 — Reading an SHM equation</summary>
<p>$y=10\sin(10t-\pi/6)$ in SI units.</p>
<p>$n=10/2\pi=1.59$ Hz</p>
<p>$T=1/n=0.628$ s</p>
<p>$v_{\max}=10\times10=100$ m/s</p>
<p>Maximum acceleration $=10^2\times10=1000$ m/s²</p>
</details>
<details class="env example" open><summary>Example 2.3 — Amplitude from two states</summary>
<p>The speed is 6 cm/s at $y=8$ cm, and 8 cm/s at $y=6$ cm.</p>
<p>$36=\omega^2(a^2-64)$</p>
<p>$64=\omega^2(a^2-36)$</p>
<p>Subtract: $28=28\omega^2$, so $\omega=1$ rad/s.</p>
<p>$a=10$ cm and $T=6.28$ s</p>
</details>
</section>

<section class="book-section" id="sec-2-2"><h2>2.2 Damped Harmonic Vibrations</h2>
<p>A resisting force $-b\,dy/dt$ acts in addition to the spring force. Put $b/m=2\lambda$ and $k/m=\omega^2$:</p>
$$\frac{d^2y}{dt^2}+2\lambda\frac{dy}{dt}+\omega^2y=0$$
<p>Try $y=e^{\alpha t}$:</p>
$$\alpha^2+2\lambda\alpha+\omega^2=0$$
$$\alpha=-\lambda\pm\sqrt{\lambda^2-\omega^2}$$
<h3>The three cases</h3>
<p><strong>Overdamped</strong> ($\lambda\gt\omega$). With $\beta=\sqrt{\lambda^2-\omega^2}$ the body creeps back without oscillating:</p>
$$y=e^{-\lambda t}\left(Ae^{\beta t}+Be^{-\beta t}\right)$$
<p><strong>Critically damped</strong> ($\lambda=\omega$). The fastest return without oscillation:</p>
$$y=(A+Bt)e^{-\lambda t}$$
<p><strong>Underdamped</strong> ($\lambda\lt\omega$). Oscillation with a decaying amplitude:</p>
$$y=ae^{-\lambda t}\sin(\omega' t+\phi),\qquad\omega'=\sqrt{\omega^2-\lambda^2}$$
<h3>Logarithmic decrement</h3>
<p>Successive maxima on the same side are one period $T'=2\pi/\omega'$ apart. Their ratio is constant:</p>
$$\frac{a_n}{a_{n+1}}=e^{\lambda T'},\qquad\delta=\ln\frac{a_n}{a_{n+1}}=\lambda T'$$
<h3>Finding the constants (underdamped)</h3>
<p>The constants $a$ and $\phi$ follow from the initial displacement and velocity. The motion is not exactly periodic, but its zeros are equally spaced by $\pi/\omega'$. Damping makes the period longer than the undamped one.</p>
<h3>Power dissipation</h3>
<p>Differentiate the underdamped solution:</p>
$$\dot y=ae^{-\lambda t}\left[-\lambda\sin(\omega't+\phi)+\omega'\cos(\omega't+\phi)\right]$$
<p>For light damping, $e^{-\lambda t}$ hardly changes in one period. Average the kinetic and potential energies over a period, using $\omega'^2+\lambda^2=\omega^2$:</p>
$$E=\bar K+\bar U=\tfrac12m\omega^2a^2e^{-2\lambda t}=E_0e^{-2\lambda t}$$
<p>The mean power dissipated is</p>
$$P=-\frac{dE}{dt}=2\lambda E$$
<p>The relaxation time, in which the energy falls to $1/e$, is</p>
$$\tau=\frac1{2\lambda}$$
<h3>Quality factor</h3>
<p>$Q$ is $2\pi$ times the energy stored divided by the energy lost per period $T'$:</p>
$$Q=2\pi\frac{E}{PT'}=\frac{\omega'}{2\lambda}\approx\frac{\omega}{2\lambda}=\frac{\sqrt{km}}{b}$$
<details class="env example" open><summary>Example 2.4 — Decay of amplitude</summary>
<p>The amplitude halves in 100 oscillations.</p>
<p>$100\,\delta=\ln2$</p>
<p>$\delta=6.93\times10^{-3}$</p>
<p>$Q\approx\pi/\delta=453$</p>
</details>
</section>

<section class="book-section" id="sec-2-3"><h2>2.3 Forced Vibrations and Resonance</h2>
<p>A periodic force $F_0\sin pt$ drives the damped oscillator. With $f_0=F_0/m$:</p>
$$\frac{d^2y}{dt^2}+2\lambda\frac{dy}{dt}+\omega^2y=f_0\sin pt$$
<p>The full solution is a transient (the damped motion of §2.2, which dies out) plus a steady state. Take the steady state as</p>
$$y=A\sin(pt-\theta)$$
<p>Substitute it, and write $f_0\sin pt=f_0\sin[(pt-\theta)+\theta]$. Equating the sine and cosine coefficients gives</p>
$$A(\omega^2-p^2)=f_0\cos\theta$$
$$2\lambda Ap=f_0\sin\theta$$
<p>Therefore</p>
$$A=\frac{f_0}{\sqrt{(\omega^2-p^2)^2+4\lambda^2p^2}},\qquad\tan\theta=\frac{2\lambda p}{\omega^2-p^2}$$
<h3>Amplitude resonance</h3>
<p>$A$ is greatest when the quantity under the square root is least:</p>
$$\frac{d}{dp}\left[(\omega^2-p^2)^2+4\lambda^2p^2\right]=0$$
$$-4p(\omega^2-p^2)+8\lambda^2p=0$$
$$p_r=\sqrt{\omega^2-2\lambda^2}$$
<p>Substituting back gives</p>
$$A_{\max}=\frac{f_0}{2\lambda\sqrt{\omega^2-\lambda^2}}$$
<p>At very low frequency $A\approx f_0/\omega^2$. At very high frequency $A\approx f_0/p^2$, which tends to zero.</p>
<h3>Velocity resonance</h3>
$$\dot y=Ap\cos(pt-\theta)$$
<p>The velocity leads the displacement by $\pi/2$. Its amplitude is</p>
$$v_0=Ap=\frac{f_0}{\sqrt{\left(\dfrac{\omega^2-p^2}{p}\right)^2+4\lambda^2}}$$
<p>It is greatest at $p=\omega$, where $v_0=f_0/2\lambda$.</p>
<h3>Phase of the driven oscillator</h3>
$$\tan\theta=\frac{2\lambda p}{\omega^2-p^2}$$
<table><thead><tr><th>Driving frequency</th><th>Lag θ</th></tr></thead><tbody>
<tr><td>$p\ll\omega$</td><td>about 0</td></tr><tr><td>$p=\omega$</td><td>$\pi/2$</td></tr><tr><td>$p\gg\omega$</td><td>approaches $\pi$</td></tr></tbody></table>
<h3>Power absorption</h3>
<p>The rate of work done by the driving force is $F\dot y$:</p>
$$P(t)=F_0\sin pt\;Ap\cos(pt-\theta)$$
<p>Expand the cosine and average over a period. Only the $\sin^2pt$ term survives:</p>
$$\langle P\rangle=\tfrac12F_0Ap\sin\theta$$
<p>From §2.3, $f_0\sin\theta=2\lambda Ap$, so</p>
$$\langle P\rangle=m\lambda p^2A^2$$
<p>This equals the mean power lost to damping. It is greatest at $p=\omega$:</p>
$$P_{\max}=\frac{mf_0^2}{4\lambda}$$
<h3>Half-power points and sharpness</h3>
<p>The power is half its maximum when</p>
$$|\omega^2-p^2|=2\lambda p$$
$$p_{1,2}=\sqrt{\omega^2+\lambda^2}\mp\lambda$$
$$\Delta p=p_2-p_1=2\lambda$$
<p>Sharpness describes how quickly the response falls away from resonance. Small damping gives a sharp peak; large damping gives a flat one.</p>
<h3>Quality factor of the driven oscillator</h3>
<p>It is the response at $p=\omega$ divided by the response at $p\to0$:</p>
$$Q=\frac{f_0/2\lambda\omega}{f_0/\omega^2}=\frac{\omega}{2\lambda}=\frac{\omega}{\Delta p}$$
<details class="env example" open><summary>Example 2.5 — A driven oscillator</summary>
<p>$m=0.20$ kg, $k=80$ N/m, $b=0.80$ N s/m, $F_0=2.0$ N.</p>
<p>$\omega=20$ rad/s, $\lambda=2.0$ s⁻¹, $f_0=10$ m/s²</p>
<p>$p_r=\sqrt{400-8}=19.8$ rad/s</p>
<p>$A$ at $p=\omega$ is $10/80=0.125$ m</p>
<p>$Q=\omega/2\lambda=5$</p>
<p>$P_{\max}=2.5$ W</p>
</details>
</section>

<section class="book-section" id="sec-2-4"><h2>2.4 Waves in Elastic Media</h2>
<p>A wave carries energy through a medium without carrying the medium along. In a transverse wave the particles move across the direction of travel. In a longitudinal wave they move along it.</p>
<h3>Definitions</h3>
<table><thead><tr><th>Term</th><th>Meaning</th></tr></thead><tbody>
<tr><td>Wavelength λ</td><td>Distance between nearest particles in the same phase</td></tr>
<tr><td>Amplitude a</td><td>Maximum displacement</td></tr>
<tr><td>Period T, frequency n</td><td>Time of one vibration; vibrations per second</td></tr>
<tr><td>Wave number k</td><td>$2\pi/\lambda$</td></tr>
<tr><td>Phase velocity v</td><td>Speed of a point of fixed phase, $\omega/k$</td></tr></tbody></table>
<p>Mechanical waves need a medium with elasticity and inertia.</p>
<h3>Progressive wave and wave equation</h3>
$$y=a\sin\frac{2\pi}{\lambda}(vt-x),\qquad v=n\lambda$$
<p>Differentiate twice with respect to $t$ and to $x$, then compare:</p>
$$\frac{\partial^2y}{\partial t^2}=v^2\frac{\partial^2y}{\partial x^2}$$
<p>The particle velocity is $\partial y/\partial t=-v\,\partial y/\partial x$.</p>
<h3>Particle velocity, strain and pressure</h3>
$$u=\frac{\partial y}{\partial t}=\frac{2\pi av}{\lambda}\cos\frac{2\pi}{\lambda}(vt-x)$$
<p>The strain is $\partial y/\partial x$. With bulk modulus $K$, the excess pressure is</p>
$$dp=-K\frac{\partial y}{\partial x}=\frac{2\pi Ka}{\lambda}\cos\frac{2\pi}{\lambda}(vt-x)$$
<p>Pressure is a quarter period out of phase with displacement.</p>
<h3>Speed on a stretched string</h3>
<p>Take tension $T$ and mass per unit length $m$. The net transverse force on an element $dx$ is $T(\partial^2y/\partial x^2)\,dx$, so</p>
$$m\,dx\frac{\partial^2y}{\partial t^2}=T\frac{\partial^2y}{\partial x^2}dx$$
$$v=\sqrt{\frac Tm}$$
<h3>Speed of longitudinal waves</h3>
<p>For an element of density $\rho$ and elastic modulus $E$, stress is $E\,\partial y/\partial x$. The net force per unit volume is its gradient:</p>
$$\rho\frac{\partial^2y}{\partial t^2}=E\frac{\partial^2y}{\partial x^2},\qquad v=\sqrt{\frac E\rho}$$
<table><thead><tr><th>Medium</th><th>Speed</th></tr></thead><tbody>
<tr><td>Solid rod (Young’s modulus)</td><td>$\sqrt{Y/\rho}$</td></tr>
<tr><td>Extended solid</td><td>$\sqrt{(K+\tfrac43\eta)/\rho}$</td></tr>
<tr><td>Liquid (bulk modulus)</td><td>$\sqrt{K/\rho}$</td></tr>
<tr><td>Gas</td><td>$\sqrt{\gamma P/\rho}$</td></tr></tbody></table>
<p>Newton assumed isothermal compressions ($K=P$). Laplace corrected this: they are adiabatic, so $K=\gamma P$.</p>
<h3>Effects on the speed of sound in a gas</h3>
$$v=\sqrt{\frac{\gamma P}{\rho}}=\sqrt{\frac{\gamma RT}{M}}$$
<table><thead><tr><th>Change</th><th>Effect</th></tr></thead><tbody>
<tr><td>Pressure (constant temperature)</td><td>None</td></tr>
<tr><td>Temperature</td><td>$v\propto\sqrt T$</td></tr>
<tr><td>Density (same γ and P)</td><td>$v\propto1/\sqrt\rho$</td></tr>
<tr><td>Humidity</td><td>Speed increases, since moist air is less dense</td></tr></tbody></table>
<p>For air at STP, Newton’s formula gives about 280 m/s. Laplace’s gives about 331 m/s, which agrees with experiment.</p>
<h3>Energy density</h3>
<p>Each particle performs SHM, so its total energy equals its maximum kinetic energy. For unit volume:</p>
$$u_E=\tfrac12\rho\omega^2a^2=2\pi^2\rho n^2a^2$$
<p>Averaged over a wavelength, half is kinetic and half potential.</p>
<h3>Intensity</h3>
<p>In one second the energy in a column of length $v$ crosses unit area:</p>
$$I=u_Ev=2\pi^2\rho n^2a^2v$$
<details class="env example" open><summary>Example 2.6 — Energy flow</summary>
<p>$a=0.25$ cm, $n=512$ Hz, $v=340$ m/s, $\rho=0.00129$ g/cm³.</p>
<p>$u_E=2\pi^2\rho n^2a^2=417$ erg/cm³</p>
<p>$I=u_Ev=1.42\times10^7$ erg cm⁻² s⁻¹</p></details>
<h3>Superposition and standing waves</h3>
<p>Displacements from several waves add. Two waves of phase difference $\delta$ and equal amplitude give amplitude $2a\cos(\delta/2)$.</p>
<p>A wave and its reflection from a fixed end at $x=0$ give</p>
$$y=a\sin(\omega t-kx)-a\sin(\omega t+kx)=-2a\sin kx\cos\omega t$$
<p>Here $k=2\pi/\lambda$. Nodes occur where $\sin kx=0$, and antinodes midway between them:</p>
$$x_{\text{node}}=\frac{s\lambda}{2},\qquad x_{\text{antinode}}=\frac{(2s+1)\lambda}{4}$$
<h3>Energy of a stationary wave</h3>
<p>Kinetic and potential energy interchange within each segment between nodes. No net energy crosses a node.</p>
<h3>Progressive and stationary waves</h3>
<table><thead><tr><th>Progressive</th><th>Stationary</th></tr></thead><tbody>
<tr><td>Moves onward</td><td>Stays in place</td></tr>
<tr><td>Same amplitude everywhere</td><td>Amplitude varies from node to antinode</td></tr>
<tr><td>Phase changes from point to point</td><td>One segment is in phase; the next is opposite</td></tr>
<tr><td>Transports energy</td><td>No net transport</td></tr></tbody></table>
<h3>Vibrating string</h3>
<p>Fixed ends require $\sin kL=0$, so $L=s\lambda/2$ and</p>
$$n_s=\frac{v}{\lambda}=\frac{s}{2L}\sqrt{\frac Tm}$$
<p>$s=1$ is the fundamental. The others are harmonics.</p>
<p><strong>Laws of a vibrating string</strong> (radius $r$, density $\rho$):</p>
<table><thead><tr><th>Law</th><th>Frequency varies as</th></tr></thead><tbody>
<tr><td>Length</td><td>$1/L$</td></tr><tr><td>Tension</td><td>$\sqrt T$</td></tr><tr><td>Mass per length</td><td>$1/\sqrt m$</td></tr><tr><td>Radius</td><td>$1/r$</td></tr><tr><td>Density</td><td>$1/\sqrt\rho$</td></tr></tbody></table>
<details class="env example" open><summary>Example 2.7 — String harmonics</summary>
<p>$L=1.0$ m, $T=100$ N, $m=0.010$ kg/m.</p>
<p>$v=\sqrt{100/0.010}=100$ m/s</p>
<p>$n_1=v/2L=50$ Hz</p>
<p>$n_2=100$ Hz and $n_3=150$ Hz</p></details>
</section>

<section class="book-section" id="sec-2-6"><h2>2.6 Fourier’s Theorem and Applications</h2>
<p>A periodic function that is single-valued, with a finite number of jumps, maxima and minima in a period (Dirichlet conditions), is a sum of harmonics:</p>
$$f(t)=\frac{a_0}{2}+\sum_{n=1}^{\infty}\left(a_n\cos n\omega t+b_n\sin n\omega t\right)$$
<p>At a jump the series gives the mean of the two sides.</p>
<h3>Orthogonality</h3>
<p>For positive integers $m,n$ over one period:</p>
$$\int_0^T\cos m\omega t\cos n\omega t\,dt=\frac T2\delta_{mn}$$
$$\int_0^T\sin m\omega t\sin n\omega t\,dt=\frac T2\delta_{mn}$$
$$\int_0^T\sin m\omega t\cos n\omega t\,dt=0$$
<p>Here $\delta_{mn}$ is 1 if $m=n$ and 0 otherwise.</p>
<h3>Euler–Fourier coefficients</h3>
<p>Integrate the series over a period. Every sine and cosine vanishes:</p>
$$a_0=\frac2T\int_0^Tf(t)\,dt$$
<p>Multiply by $\cos m\omega t$ and integrate. Only one term survives:</p>
$$a_m=\frac2T\int_0^Tf(t)\cos m\omega t\,dt$$
<p>Multiplying by $\sin m\omega t$ instead gives</p>
$$b_m=\frac2T\int_0^Tf(t)\sin m\omega t\,dt$$
<h3>Symmetry shortcuts</h3>
<table><thead><tr><th>Symmetry</th><th>Terms present</th></tr></thead><tbody>
<tr><td>Even, $f(-x)=f(x)$</td><td>Constant and cosines</td></tr>
<tr><td>Odd, $f(-x)=-f(x)$</td><td>Sines</td></tr>
<tr><td>Half-wave, $f(x+\pi)=-f(x)$</td><td>Odd harmonics</td></tr></tbody></table>
<p>The three waves below are odd, with $x=\omega t$, so</p>
$$b_n=\frac2\pi\int_0^\pi f(x)\sin nx\,dx$$
<h3>Square wave</h3>
<p>$f=A$ for $0\lt x\lt\pi$.</p>
$$b_n=\frac{2A}{n\pi}(1-\cos n\pi)$$
$$f=\frac{4A}{\pi}\left(\sin x+\frac{\sin3x}3+\frac{\sin5x}5+\cdots\right)$$
<h3>Sawtooth wave</h3>
<p>$f=Ax/\pi$ for $-\pi\lt x\lt\pi$. Integrate by parts:</p>
$$b_n=\frac{2A}{\pi^2}\int_0^\pi x\sin nx\,dx=\frac{2A(-1)^{n+1}}{n\pi}$$
$$f=\frac{2A}{\pi}\left(\sin x-\frac{\sin2x}2+\frac{\sin3x}3-\cdots\right)$$
<h3>Triangular wave</h3>
<p>$f=2Ax/\pi$ up to $\pi/2$, then $2A(\pi-x)/\pi$. Integrating the two pieces:</p>
$$b_n=\frac{8A}{\pi^2n^2}\sin\frac{n\pi}2$$
$$f=\frac{8A}{\pi^2}\left(\sin x-\frac{\sin3x}9+\frac{\sin5x}{25}-\cdots\right)$$
<h3>Application: string plucked at the middle</h3>
<p>The ends are fixed and the string starts at rest, so</p>
$$y(x,t)=\sum_{n=1}^\infty B_n\sin\frac{n\pi x}L\cos\frac{n\pi vt}L$$
<p>At $t=0$ the shape is a triangle of height $h$:</p>
$$B_n=\frac2L\int_0^Ly(x,0)\sin\frac{n\pi x}L\,dx=\frac{8h}{\pi^2n^2}\sin\frac{n\pi}2$$
<p>Even harmonics are absent. The amplitudes fall as $1/n^2$.</p>
<p>The mixture of harmonics decides the quality of a musical note. Fourier analysis is also used for AC signals and filters.</p>
<h2>Chapter 2 review questions</h2><ol>
<li>Derive and solve the differential equation of SHM.</li>
<li>Show that the total energy in SHM is constant.</li>
<li>Discuss the three cases of damping. Define logarithmic decrement and Q.</li>
<li>Derive the amplitude and phase of a forced oscillator. When does resonance occur?</li>
<li>Derive the wave equation and the speed of a wave on a string.</li>
<li>Explain Laplace’s correction.</li>
<li>State Fourier’s theorem and expand a square wave.</li></ol></section>
` };
