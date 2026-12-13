/* Unit IV — Chapter 4: Thermal Radiation */
window.BOOK_CHAPTERS = window.BOOK_CHAPTERS || {};
window.BOOK_CHAPTERS.ch4 = { html: String.raw`

<header class="chapter-open">
  <p class="chapter-number">Unit IV · Chapter 4</p>
  <h1>Thermal Radiation</h1>
  <p><em>Primary reference: Saha &amp; Srivastava, <em>A Treatise on Heat</em>. Content follows your teacher's reference notes.</em></p>
</header>

<h3>How this chapter follows your syllabus</h3>
<table><thead><tr><th>Syllabus topic</th><th>Here</th></tr></thead><tbody>
<tr><td>Blackbody radiation</td><td>§4.1, §4.2 (Stefan–Boltzmann law)</td></tr>
<tr><td>Wien's law</td><td>§4.2</td></tr>
<tr><td>Planck's law</td><td>§4.3, §4.4</td></tr>
</tbody></table>
<div class="objectives"><p class="box-title">Learning objectives</p>
<ul>
<li>define emissive, absorptive and reflecting power, describe a black body and state and prove Kirchhoff's law;</li>
<li>find the energy density and pressure of diffuse radiation and derive the Stefan–Boltzmann law thermodynamically;</li>
<li>derive Wien's displacement and distribution laws;</li>
<li>derive the Rayleigh–Jeans law, explain the ultraviolet catastrophe, and derive Planck's law and its limits.</li>
</ul></div>
<div class="blueprint"><p class="box-title">Core Blueprint (Must-Know)</p>
<ul>
<li>$e_\lambda/a_\lambda=E_\lambda$ (Kirchhoff); $P=\tfrac13E$; $E=aT^4$; $E_b=\sigma T^4$, $\sigma=ac/4$.</li>
<li>$\lambda_mT=b=2.898\times10^{-3}$ m K; $E_\lambda=C\lambda^{-5}f(\lambda T)$.</li>
<li>Rayleigh–Jeans: $E_\lambda d\lambda=8\pi kT\lambda^{-4}d\lambda$.</li>
<li>Planck: $E_\lambda d\lambda=\dfrac{8\pi hc}{\lambda^5}\dfrac{d\lambda}{e^{hc/\lambda kT}-1}$.</li>
</ul></div>

<!-- ============ 4.1 ============ -->
<section class="book-section" id="sec-4-1">
<h2>4.1 Blackbody Radiation &amp; Kirchhoff's Law</h2>
<p><em>Reference: Chapter 19, Arts. 19.1 to 19.8.</em></p>

<h3>Thermal radiation</h3>
<p>Heat passes from a hot body to a cold one even through a vacuum, where conduction and convection are impossible: this is <em>radiation</em>. Heat rays are electromagnetic waves: they travel in straight lines at $c=3\times10^8$ m s$^{-1}$, obey the laws of optics, carry energy and exert pressure, and under proper conditions give light. Below about 550 °C they are almost all infra-red. Radiation can be non-thermal (antenna currents, gas discharge, X-rays from electron impact, $\gamma$-rays, fluorescence) or <em>thermal</em>, emitted by a solid or liquid because it is hot; only thermal radiation is considered here, and its character depends only on the temperature (and, for non-black bodies, the surface).</p>
<table><thead><tr><th>Region</th><th>Wavelength</th></tr></thead><tbody>
<tr><td>Radio</td><td>$\gt1$ m</td></tr><tr><td>Microwave</td><td>1 mm to 1 m</td></tr><tr><td>Infra-red</td><td>0.7 µm to 1 mm</td></tr><tr><td>Visible</td><td>0.4 to 0.7 µm</td></tr><tr><td>Ultraviolet</td><td>about 10 nm to 0.4 µm</td></tr><tr><td>X-rays</td><td>about 0.01 to 10 nm</td></tr><tr><td>$\gamma$-rays</td><td>$\lt0.01$ nm</td></tr>
</tbody></table>
<p>The <em>monochromatic emittance</em> $W_\lambda$ (energy per unit time per unit area per unit wavelength) plotted against $\lambda$ gives a curve that differs from material to material at the same temperature, but no curve exceeds that of the black body.</p>

<h3>Emission, absorption and Prévost's exchanges</h3>
<p>All bodies radiate continuously. A body hotter than its surroundings emits more than it absorbs and cools; a colder one gains; at equal temperature the two rates are equal (thermal equilibrium). By Prévost's <b>theory of exchanges</b> (1792), <em>all bodies, hot or cold, continually emit radiation and absorb what falls on them</em>; there are no separate "cold rays". Two bodies at unequal temperatures both emit and both absorb; the colder emits less and absorbs more, so it warms until equal temperatures are reached, after which the exchange continues with equal emission and absorption.</p>
<p><b>Emittance and absorptance.</b> Consider opaque bodies in equilibrium with each other and with radiation of uniform intensity $I$ in a narrow band. A body of absorptance $a$ absorbs $aI$ and, to stay in equilibrium, emits the same, so for several bodies $e_1/a_1=e_2/a_2=\dots$: <em>a good emitter is a good absorber, and conversely</em>.</p>

<h3>The black body</h3>
<p>Incident radiation is partly reflected, absorbed and transmitted: $r+a+t=1$ (each may depend on wavelength, $r_\lambda,a_\lambda,t_\lambda$). A <em>perfectly white</em> body has $a=t=0$, $r=1$ (chalk approaches it for visible light). A <em>perfectly black</em> body has $r=t=0$, $a=1$: it absorbs everything and reflects and transmits nothing.</p>
<p>Kirchhoff showed that <b>an enclosure with opaque walls maintained at constant temperature behaves as a black body</b>: radiation entering a small hole is reflected repeatedly inside and finally absorbed, and the radiation inside, and that leaving the hole, is "full" (black-body) radiation depending only on $T$.</p>
<p><b>Féry's black body.</b> A double-walled hollow metal sphere with a small aperture $O$; the inner surface is coated with lamp-black, the outer surface nickel-plated (to reduce loss), and opposite $O$ there is a small conical projection $C$ so that rays entering are not reflected straight back. Radiation entering at $O$ suffers multiple reflections and is absorbed. Only the hole, not the walls, acts as the black-body radiator.</p>

<h3>Definitions</h3>
<ul>
<li><b>Emissive power</b> $e_\lambda$: energy emitted per unit area per unit time per unit wavelength interval at $\lambda$; for a black body $E_\lambda$ (depends only on $T$ and $\lambda$).</li>
<li><b>Absorptive power</b> $a_\lambda$: fraction of incident energy of wavelength $\lambda$ absorbed.</li>
<li><b>Reflecting</b> and <b>transmitting powers</b>: the fractions reflected and transmitted; $r+a+t=1$.</li>
<li><b>Surface emissivity</b>: heat radiated per unit area per second per unit temperature difference between the surface and its surroundings. <em>Relative emittance</em> $e$ is the ratio of a body's total emissive power to that of a black body at the same temperature.</li>
</ul>

<h3>Kirchhoff's law</h3>
<div class="env law"><p class="env-head">Law 4.1 (Kirchhoff, 1859)</p>
<p>The ratio of the emissive power to the absorptive power, for radiation of a given wavelength, is the same for all bodies at the same temperature, and equals the emissive power of a perfectly black body at that temperature and wavelength:</p>
$$\frac{e_\lambda}{a_\lambda}=E_\lambda.\tag{4.1}$$
</div>
<div class="env proof"><p class="env-head">Proof</p>
<p>Place a body in an opaque, insulated enclosure at uniform $T$. By Lambert's cosine law an element $dA$ emits into the solid angle $d\omega=\sin\theta\,d\theta\,d\phi$ at angle $\theta$ an energy proportional to $e_\lambda\cos\theta\,d\omega\,dA$; integrating over the hemisphere ($\int\sin\theta\cos\theta\,d\theta=\tfrac12$, $\int d\phi=2\pi$) gives $\pi e_\lambda$ times the geometric factor. The enclosure wall elements send radiation of emissive power $E'_\lambda$ to $dA$, of which $dA$ absorbs the fraction $a_\lambda$; summed over the enclosure this is $\pi a_\lambda E'_\lambda$ (same geometry). In the steady state emission equals absorption for each wavelength (otherwise the radiation at that wavelength would change, upsetting the equilibrium), so $e_\lambda=a_\lambda E'_\lambda$, i.e. $e_\lambda/a_\lambda=E'_\lambda$. The same body in a different enclosure at the same $T$ gives $E''_\lambda$ with the same ratio, so $E'_\lambda=E''_\lambda$ is independent of the enclosure; putting in a black body ($a_\lambda=1$) shows $e_\lambda=E'_\lambda$, so $E'_\lambda$ is the black-body emissive power. $\blacksquare$</p></div>
<p><b>Applications.</b> Kirchhoff's law opened <em>astrophysics</em> and <em>spectrum analysis</em>. The <em>Fraunhofer lines</em>, dark lines in the solar spectrum, arise because the hot photosphere emits a continuous spectrum, and the cooler gases above it absorb exactly the wavelengths they would emit, so each element in the Sun's atmosphere can be identified. Every kind of atom, suitably excited, emits (and absorbs) its own characteristic wavelengths, which identify it.</p>

<h3>Intensity, energy density and pressure of diffuse radiation</h3>
<div class="env derivation"><p class="env-head">Derivation 4.2 (Energy density and pressure)</p>
<p>In an enclosure at uniform $T$ let $K$ be the <em>intensity</em> (energy per second per unit area normal to the beam per unit solid angle, independent of direction). Through $dA$ in the solid angle $d\omega$ at angle $\theta$ pass $K\cos\theta\,dA\,d\omega$ per second; integrating over a hemisphere, $\int_0^{2\pi}\!\int_0^{\pi/2}K\cos\theta\sin\theta\,d\theta\,d\phi=\pi K$, so the energy crossing unit area per second is $\pi K$. Since this equals the black-body emissive power,</p>
$$E_b=\pi K.$$
<p>For the energy density $E$, take a small volume $v$ at the centre of a large sphere; radiation from an element $dA$ of the sphere in a cone of section $\sigma$ and length $l$ contributes $K\sigma l\,dA/(r^2c)$; summing over cones ($\sum\sigma l=v$) and over the whole sphere ($4\pi r^2$) gives $4\pi Kv/c$, so</p>
$$E=\frac{4\pi K}c,\qquad E_b=\frac{cE}4.\tag{4.2}$$
<p><b>Pressure.</b> On a perfectly reflecting unit area, the radiation arriving per second from an annulus at inclination $\theta$ is $2\pi K\cos\theta\sin\theta\,d\theta$, and each unit of energy carries momentum $1/c$ and delivers $2\cos\theta/c$ in reflection; integrating over the hemisphere ($\int\cos^2\theta\sin\theta\,d\theta=1/3$) the pressure is $\dfrac{4\pi K}{3c}$, so</p>
$$P=\tfrac13E.\tag{4.3}$$
<p>The pressure of diffuse radiation is one-third of its energy density (compare the gas, $P=\tfrac23E_{kin}$).</p></div>
<div class="takeaways"><p class="box-title">Key takeaways</p><ul>
<li>$r+a+t=1$; black body: $a=1$. Good emitter = good absorber.</li>
<li>Kirchhoff: $e_\lambda/a_\lambda=E_\lambda(T)$, universal.</li>
<li>$E=4\pi K/c$, $E_b=cE/4$, $P=E/3$.</li>
</ul></div>
</section>

<!-- ============ 4.2 ============ -->
<section class="book-section" id="sec-4-2">
<h2>4.2 Stefan–Boltzmann Law &amp; Wien's Law</h2>
<p><em>Reference: Chapter 19, Arts. 19.9 and 19.10.</em></p>
<h3>Stefan–Boltzmann law</h3>
<div class="env law"><p class="env-head">Law 4.3 (Stefan–Boltzmann)</p>
<p>The energy emitted per second per unit area by a black body is proportional to the fourth power of its absolute temperature. For a black body at $T$ in black surroundings at $T_0$ the net loss is</p>
$$E_b=\sigma T^4,\qquad E=\sigma(T^4-T_0^4),\qquad \sigma=5.67\times10^{-8}\ \mathrm{W\,m^{-2}K^{-4}}.\tag{4.4}$$
<p>A body of relative emittance $e$ loses $e\sigma(T^4-T_0^4)$ per unit area per second.</p></div>
<div class="env derivation"><p class="env-head">Derivation 4.4 (Thermodynamic derivation)</p>
<p>Radiation of energy density $E(T)$ fills volume $V$ with total energy $EV$ and pressure $P=E/3$. Let a small heat $dQ$ enter while $V$ increases by $dV$. By the first law</p>
$$dQ=d(EV)+P\,dV=V\,dE+\tfrac43E\,dV.$$
<p>By the second law $dS=dQ/T$; with $E=E(T)$, $S=S(E,V)$:</p>
$$\Big(\frac{\partial S}{\partial E}\Big)_V=\frac VT,\qquad\Big(\frac{\partial S}{\partial V}\Big)_E=\frac{4E}{3T}.$$
<p>$dS$ is a perfect differential, so $\partial_V(V/T)=\partial_E(4E/3T)$. As $T$ depends on $E$ only, $\dfrac1T=\dfrac4{3T}-\dfrac{4E}{3T^2}\dfrac{dT}{dE}$, i.e. $\dfrac{dE}E=4\dfrac{dT}T$. Integrating,</p>
$$E=aT^4,\qquad E_b=\frac{cE}4=\frac{ac}4T^4=\sigma T^4.\tag{4.5}$$
<p>$a$ is the radiation-density constant, $\sigma=ac/4$. A black body at $T$ also absorbs the radiation $\sigma T_0^4$ of its black surroundings, giving the net loss in (4.4).</p></div>

<h3>Wien's law</h3>
<p>Stefan–Boltzmann gives the <em>total</em> radiation; the next question is how it is spread over wavelength. The first step was Wien (1893): the spectral energy density can be written</p>
$$E_\lambda\,d\lambda=C\lambda^{-5}f(\lambda T)\,d\lambda,\tag{4.6}$$
<p>and, if radiation of one wavelength is changed adiabatically into another, the temperature changes inversely as the wavelength: $\lambda T=$ constant. This is <b>Wien's displacement law</b>.</p>
<div class="env derivation"><p class="env-head">Derivation 4.5 (Displacement law)</p>
<p>Let black radiation fill a sphere of radius $r$ with perfectly, diffusely reflecting walls receding slowly at speed $u\ll c$; the adiabatic expansion lowers $T$ but the radiation stays black. Each reflection from the receding wall Doppler-shifts the wavelength: at incidence angle $\alpha$, $\delta\lambda=\dfrac{2u\cos\alpha}c\lambda$ (for normal incidence $\lambda'=\lambda(c+u)/(c-u)\approx\lambda(1+2u/c)$). A chord at angle $\alpha_i$ in a sphere has length $s_i=2r\cos\alpha_i$, so $\cos\alpha_i=s_i/2r$; summing over the reflections in a time $t$ (total path $ct$) gives</p>
$$\frac{\delta\lambda}\lambda=\frac{2u}{c}\sum\frac{s_i}{2r}=\frac{u\,t}{r}=\frac{\delta r}r,\qquad\text{so}\quad\lambda\propto r.$$
<p>For the radiation, $dQ=0$: $V\,dE+\tfrac43E\,dV=0$, so $E\propto V^{-4/3}$; with $E=aT^4$, $TV^{1/3}=$ const, i.e. $T\propto1/r$. Hence</p>
$$\lambda T=\text{constant}.\tag{4.7}$$
</div>
<div class="env derivation"><p class="env-head">Derivation 4.6 (Distribution law)</p>
<p>Isolate the waves between $\lambda$ and $\lambda+d\lambda$. In the adiabatic change their energy $E_\lambda\,d\lambda\,V$ varies as $r^{-1}$ (the energy of a wave falls as its wavelength rises) while $d\lambda\propto r$ and $V\propto r^3$, so $E_\lambda\,\lambda^5$ stays constant for corresponding wavelengths (equal $\lambda T$); thus $E_\lambda\lambda^5$ is a function of $\lambda T$ only. In the usual form (Wien's distribution law)</p>
$$E_\lambda\,d\lambda=\frac{c_1}{\lambda^5}e^{-c_2/\lambda T}\,d\lambda,\tag{4.8}$$
<p>with $c_1,c_2$ adjustable constants fitted by Wien. At corresponding wavelengths the energy density rises as $T^5$, and the peak of $E_\lambda$ obeys $\lambda_mT=b$, a constant (Fig. 4.1). Maximising (4.8) gives $\lambda_mT=c_2/5=0.287$ cm K.</p></div>
<figure>
<svg viewBox="0 0 360 180" width="360" role="img" aria-label="Black-body spectra at three temperatures; the peak moves to shorter wavelength and rises as temperature increases">
  <path d="M40 150H340M40 150V15" stroke="currentColor" fill="none"/>
  <path d="M40 150Q90 148 130 100T200 130T335 146" fill="none" stroke-width="2" style="stroke:var(--blue)"/>
  <path d="M40 150Q80 140 105 60T170 105T335 142" fill="none" stroke-width="2" style="stroke:var(--accent)"/>
  <path d="M40 150Q62 120 80 28T140 85T335 138" fill="none" stroke-width="2" style="stroke:var(--amber)"/>
  <path d="M130 100V150M105 60V150M80 28V150" stroke="currentColor" stroke-dasharray="3 3" fill="none"/>
  <g fill="currentColor" font-size="14" font-style="italic"><text x="300" y="170">λ</text><text x="44" y="16">E_λ</text><text x="136" y="96">T₁</text><text x="110" y="56">T₂</text><text x="86" y="26">T₃</text></g>
</svg>
<figcaption>Fig. 4.1 — Spectra at $T_1\lt T_2\lt T_3$: the peak rises and moves to shorter $\lambda$ with $\lambda_mT$ constant.</figcaption></figure>
<div class="takeaways"><p class="box-title">Key takeaways</p><ul>
<li>$E=aT^4$ follows from the first and second laws plus $P=E/3$; $\sigma=ac/4$.</li>
<li>Wien displacement: $\lambda T$ constant on adiabatic change; $\lambda_mT=b$.</li>
<li>Wien's distribution is good at short $\lambda$ but fails at long $\lambda$.</li>
</ul></div>
</section>

<!-- ============ 4.3 ============ -->
<section class="book-section" id="sec-4-3">
<h2>4.3 Rayleigh–Jeans Law</h2>
<p><em>Reference: Chapter 19, Art. 19.11.</em></p>
<p>Wien's law is largely empirical (two fitted constants) and fails at long wavelengths (Lummer and Pringsheim's data at 1646 K). Rayleigh and Jeans derived the distribution from classical physics using two theorems: <b>standing waves in a hollow space</b> and <b>equipartition of energy</b>. The enclosure is filled with radiation of all frequencies reflected from the walls; the energy in a wavelength interval is the number of independent standing-wave <em>modes</em> in it times the mean energy of each.</p>
<div class="env derivation"><p class="env-head">Derivation 4.7 (Rayleigh–Jeans law)</p>
<p><b>Modes.</b> Between parallel walls a distance $a$ apart a wave at normal incidence forms standing waves with nodes at the walls, so $a=n\lambda/2$. In a cube of side $a$ a plane wave with direction cosines $l,m,n$ requires $2al/\lambda=n_1$, $2am/\lambda=n_2$, $2an/\lambda=n_3$ (positive integers); squaring and adding, with $l^2+m^2+n^2=1$,</p>
$$n_1^2+n_2^2+n_3^2=\frac{4a^2}{\lambda^2}=\frac{4a^2\nu^2}{c^2}.$$
<p>The integer triples fill a lattice in the positive octant; the modes with frequency between $\nu$ and $\nu+d\nu$ lie in a shell between radii $R=2a\nu/c$ and $R+dR$, of volume $\tfrac18\cdot4\pi R^2dR=\dfrac{4\pi a^3\nu^2}{c^3}d\nu$, i.e. $4\pi\nu^2d\nu/c^3$ per unit volume. Each ray is two independent polarisations, so double it:</p>
$$\text{modes per unit volume}=\frac{8\pi\nu^2}{c^3}d\nu.$$
<p><b>Equipartition.</b> A one-dimensional oscillator has mean kinetic energy $\tfrac12kT$ and equal mean potential energy, so each mode has mean energy $kT$:</p>
$$E_\nu\,d\nu=\frac{8\pi\nu^2}{c^3}kT\,d\nu,\qquad E_\lambda\,d\lambda=\frac{8\pi kT}{\lambda^4}d\lambda.\tag{4.9}$$
</div>
<p><b>Assessment.</b> The law fits at long wavelengths but, rising as $\lambda^{-4}$, gives infinite energy density as $\lambda\to0$ (and, integrated over all wavelengths, infinite total energy): the <b>ultraviolet catastrophe</b>. Yet theoretically it is the stronger of the two, since it is rigorously derived from classical physics without arbitrary constants, so the failure points to an error in classical physics itself.</p>
<div class="takeaways"><p class="box-title">Key takeaways</p><ul>
<li>Modes per unit volume $=8\pi\nu^2d\nu/c^3$; classical mean energy $kT$ per mode.</li>
<li>$E_\lambda d\lambda=8\pi kT\lambda^{-4}d\lambda$: correct for long $\lambda$, diverges for short.</li>
</ul></div>
</section>

<!-- ============ 4.4 ============ -->
<section class="book-section" id="sec-4-4">
<h2>4.4 Planck's Radiation Law</h2>
<p><em>Reference: Chapter 19, Arts. 19.12 to 19.14.</em></p>
<p>Planck first modified Wien's formula empirically to fit the whole curve, then sought a theory. The catastrophe in Rayleigh's derivation comes from assuming that the energy of a mode can take <em>any</em> value (probability $\propto e^{-E/kT}$), so an infinite number of high-frequency modes each take $kT$.</p>
<div class="env law"><p class="env-head">Law 4.8 (Planck's hypothesis)</p>
<p>A mode of frequency $\nu$ can receive energy from the walls only in discrete multiples of a quantum, $\varepsilon=h\nu$, with $h$ Planck's constant ($6.63\times10^{-34}$ J s). Its energy is $0,\varepsilon,2\varepsilon,\dots$</p></div>
<div class="env derivation"><p class="env-head">Derivation 4.9 (Planck's formula)</p>
<p>By Boltzmann's law the number of oscillators with energy $m\varepsilon$ is $N_0e^{-m\varepsilon/kT}$. With $x=e^{-\varepsilon/kT}\lt1$ the mean energy is</p>
$$\bar\varepsilon=\frac{\sum m\varepsilon\,x^m}{\sum x^m}=\varepsilon\frac{x/(1-x)^2}{1/(1-x)}=\frac{\varepsilon x}{1-x}=\frac{h\nu}{e^{h\nu/kT}-1},$$
<p>not $kT$. Multiplying by the number of modes $8\pi\nu^2d\nu/c^3$, and using $\nu=c/\lambda$, $|d\nu|=c\,d\lambda/\lambda^2$:</p>
$$E_\nu\,d\nu=\frac{8\pi h\nu^3}{c^3}\frac{d\nu}{e^{h\nu/kT}-1},\qquad E_\lambda\,d\lambda=\frac{8\pi hc}{\lambda^5}\,\frac{d\lambda}{e^{hc/\lambda kT}-1}.\tag{4.10}$$
</div>
<p><b>How Planck avoids the catastrophe.</b> For $h\nu\gg kT$ the quantum is so large compared with $kT$ that high-frequency modes are almost never excited: the mean energy falls exponentially, cutting off the short-wavelength end. <b>The quantum</b> $h\nu$ is the smallest energy a mode of frequency $\nu$ can exchange; the energy of the radiation comes in packets (photons). The average photon energy in cavity radiation is $2.70\,kT$.</p>
<div data-sim="blackbody"></div>
<h3>Deductions from Planck's law</h3>
<p>Let $x=hc/\lambda kT$.</p>
<ol>
<li><b>Wien's law</b> (short $\lambda$, low $T$: $x\gg1$, $e^x-1\approx e^x$): $E_\lambda d\lambda\approx c_1\lambda^{-5}e^{-c_2/\lambda T}d\lambda$ with $c_1=8\pi hc$, $c_2=hc/k$; Wien's fitted constants are now expressed through fundamental constants.</li>
<li><b>Rayleigh–Jeans law</b> (long $\lambda$, high $T$: $x\ll1$, $e^x-1\approx x$): $E_\lambda d\lambda\approx8\pi kT\lambda^{-4}d\lambda$.</li>
<li><b>Wien's displacement law.</b> Setting $dE_\lambda/d\lambda=0$ in (4.10) gives $5(1-e^{-x})=x$, whose root is $x=4.965$, so
$$\lambda_mT=\frac{hc}{4.965\,k}=0.2898\ \text{cm K}=2.898\times10^{-3}\ \text{m K}.\tag{4.11}$$</li>
<li><b>Stefan–Boltzmann law.</b> Integrating (4.10) over all $\lambda$ (with $\int_0^\infty\dfrac{x^3dx}{e^x-1}=\dfrac{\pi^4}{15}$):
$$E=\frac{8\pi^5k^4}{15h^3c^3}T^4=aT^4,\qquad\sigma=\frac{ac}4=\frac{2\pi^5k^4}{15h^3c^2}=5.67\times10^{-8}\ \mathrm{W\,m^{-2}K^{-4}}.\tag{4.12}$$</li>
</ol>
<h3>Comparison of the three laws</h3>
<p>In terms of $x$ the three laws are $\dfrac{8\pi kT}{\lambda^4}\times\Big\{\dfrac{x}{e^x-1}\ (\text{Planck}),\ 1\ (\text{Rayleigh–Jeans}),\ xe^{-x}\ (\text{Wien})\Big\}$. Planck's differs from Rayleigh–Jeans by $x/(e^x-1)$, near 1 for small $x$ and tending to zero for large $x$, which cures the catastrophe; it equals Wien's for large $x$.</p>
<table><thead><tr><th></th><th>Wien</th><th>Rayleigh–Jeans</th><th>Planck</th></tr></thead><tbody>
<tr><td>Basis</td><td>thermodynamics + empirical fit</td><td>classical waves + equipartition</td><td>quantisation $\varepsilon=h\nu$</td></tr>
<tr><td>Valid for</td><td>short $\lambda$, low $T$</td><td>long $\lambda$, high $T$</td><td>all $\lambda$, all $T$</td></tr>
<tr><td>Long $\lambda$</td><td>fails</td><td>correct</td><td>correct</td></tr>
<tr><td>Short $\lambda$</td><td>correct</td><td>diverges</td><td>correct</td></tr>
<tr><td>Maximum?</td><td>yes, $\lambda_mT=0.287$ cm K</td><td>none</td><td>yes, $\lambda_mT=0.2898$ cm K</td></tr>
</tbody></table>
<div class="trap">Wien's displacement law gives where the peak of $E_\lambda$ <em>per unit wavelength</em> lies; the peak per unit frequency is at a different place. Rayleigh–Jeans is not "wrong maths": it is correct classical physics applied where classical physics fails.</div>
<div class="takeaways"><p class="box-title">Key takeaways</p><ul>
<li>$\bar\varepsilon=h\nu/(e^{h\nu/kT}-1)$ replaces $kT$; this gives (4.10).</li>
<li>Limits: Wien ($x\gg1$), Rayleigh–Jeans ($x\ll1$); also $\lambda_mT=0.2898$ cm K and $\sigma=2\pi^5k^4/15h^3c^2$.</li>
</ul></div>
</section>

<div class="formula-sheet"><p class="box-title">Chapter 4 formula sheet</p>
<table>
<thead><tr><th scope="col">Topic</th><th scope="col">Result</th></tr></thead>
<tbody>
<tr><td>Absorption</td><td>$r+a+t=1$; black body $a=1$</td></tr>
<tr><td>Kirchhoff</td><td>$e_\lambda/a_\lambda=E_\lambda$</td></tr>
<tr><td>Diffuse radiation</td><td>$E=4\pi K/c$, $E_b=\pi K=cE/4$, $P=E/3$</td></tr>
<tr><td>Stefan–Boltzmann</td><td>$E=aT^4$, $E_b=\sigma T^4$, $\sigma=ac/4$; net $e\sigma(T^4-T_0^4)$</td></tr>
<tr><td>Wien</td><td>$\lambda T$ const; $E_\lambda d\lambda=c_1\lambda^{-5}e^{-c_2/\lambda T}d\lambda$; $\lambda_mT=2.898\times10^{-3}$ m K</td></tr>
<tr><td>Rayleigh–Jeans</td><td>$8\pi kT\lambda^{-4}d\lambda$; modes $8\pi\nu^2d\nu/c^3$</td></tr>
<tr><td>Planck</td><td>$\dfrac{8\pi hc}{\lambda^5}\dfrac{d\lambda}{e^{hc/\lambda kT}-1}$; $\bar\varepsilon=\dfrac{h\nu}{e^{h\nu/kT}-1}$</td></tr>
</tbody>
</table></div>
<div>
<h2>Chapter 4 problems from the reference</h2>
<p>Questions only; answers printed in the reference are kept in brackets. Items on Newton's law of cooling and the solar constant are left out because they are outside the syllabus.</p>
<p><em>Problems solved in the reference (statements only):</em></p><ul class="ref-problems"><li><b>Ex. 19.1.</b> Each square metre of the Sun's surface radiates energy at the rate of $6.3\times10^{7}\ \text{J m}^{-2}\text{s}^{-1}$. Assuming Stefan's law applies, find the temperature of the Sun's surface. ($\sigma=5.669\times10^{-8}\ \text{W m}^{-2}\text{K}^{-4}$.)</li><li><b>Ex. 19.2.</b> Two large, closely spaced concentric spheres (both black-body radiators) are maintained at 200 K and 300 K. The space between them is evacuated. Calculate the net rate of energy transfer between them.</li><li><b>Ex. 19.3.</b> The relative emittance of tungsten is approximately 0.35. A tungsten sphere of surface area $10^{-3}\ \text{m}^2$ is suspended inside a large evacuated enclosure whose walls are at 300 K. What power input is required to keep the sphere at 3000 K? (Conduction along the supports is negligible.)</li><li><b>Ex. 19.4.</b> Calculate the energy radiated per minute from the filament of an incandescent lamp at 2000 K, if its surface area is $5.0\times10^{-5}\ \text{m}^2$ and its relative emittance is 0.85.</li><li><b>Ex. 19.5.</b> An iron furnace radiates $1.53\times10^{5}$ calories per hour through an opening of cross-section $10^{-4}\ \text{m}^2$. If the relative emittance of the furnace is 0.80, calculate its temperature. ($\sigma=1.36\times10^{-8}\ \text{cal m}^{-2}\text{s}^{-1}\text{K}^{-4}$.)</li><li><b>Ex. 19.6.</b> An aluminium foil of relative emittance 0.1 is placed between two concentric spheres at 300 K and 200 K. Calculate the temperature of the foil when the steady state is reached, and the rate of energy transfer between one of the spheres and the foil. Take the spheres to be perfect black bodies.</li><li><b>Ex. 19.8.</b> Radiation from a perfect black body at 127 °C falls on one face of a thermocouple connected to a mirror galvanometer, and the deflection is 2°. The thermocouple is then turned toward a furnace and the deflection is 32°. Calculate the temperature of the furnace, assuming the other junction to be at 0 °C and the thermocouple response to be linear.</li><li><b>Ex. 19.11.</b> Calculate the black-body temperature of the Sun from the data: Stefan's constant $\sigma=1.37\times10^{-12}\ \text{cal cm}^{-2}\text{s}^{-1}\text{K}^{-4}$; solar constant $S=2.3\ \text{cal cm}^{-2}\text{min}^{-1}$; radius of the Sun $r=7\times10^{10}$ cm; Sun–Earth distance $R=1.5\times10^{13}$ cm.</li><li><b>Ex. 19.12.</b> A black body at 1646 K has the wavelength of maximum emission $\lambda_m=1.78\ \mu\text{m}$. Find the temperature of the Moon (assumed a black body) if its $\lambda_m$ is 14 µm.</li><li><b>Ex. 19.13.</b> Use Stefan's law to show that the total radiant energy emitted by the Sun per second is $3.95\times10^{26}$ J, and that the rate at which energy reaches the top of the Earth's atmosphere is 1.4 kW m$^{-2}$. Assume the Sun is a black body at 5800 K. (Radius of the Sun $r=7\times10^{8}$ m; Sun–Earth distance $R=1.5\times10^{11}$ m; $\sigma=5.672\times10^{-8}$ SI.)</li><li><b>Ex. 19.15.</b> Show that the average energy of the photons in cavity radiation at temperature $T$ is $\bar\varepsilon=2.70\,kT$, and that the total number of photons emitted per second per unit area by a black body at temperature $T$ is</li></ul><p><em>Theory:</em></p><ol><li>Define <em>emissive power</em> and <em>absorptive power</em> of a substance in connection with thermal radiation. What is a black body, and what is meant by black-body radiation?</li><li>Define the term "perfectly black body". Discuss the possibility of realizing one in practice. Discuss the analogy between black-body radiation and a perfect gas. Derive an expression for the pressure of radiation inside a black-body chamber.</li><li>What is a black body? State and prove Kirchhoff's law of thermal radiation.</li><li>Show that the pressure due to diffuse black-body radiation is one-third of the energy density of the radiation.</li><li>Show that the energy density of black-body radiation is proportional to the fourth power of its absolute temperature.</li><li>Show that the energy density of radiation inside a uniformly heated enclosure is $E=4\pi K/c$, where $K$ is the specific intensity of radiation and $c$ the velocity of light.</li><li>A material at initial temperature $T_1$ is placed in a hollow enclosure maintained at constant temperature $T$. Show that equilibrium is attained when (i) the temperature of the material is $T$, and (ii) $e_\lambda/a_\lambda=E_\lambda$, where $e_\lambda$ and $a_\lambda$ are the emissive and absorptive powers of the material and $E_\lambda$ is the emissive power of a perfect black body for wavelength $\lambda$ at temperature $T$.</li><li>Applying the principles of thermodynamics, prove that the energy density $E$ of black-body radiation in a cavity with perfectly reflecting walls at constant temperature $T$ is $E=aT^4$, where $a$ is a constant.</li><li>State and prove the Stefan–Boltzmann law of radiation.</li><li>Derive Wien's law for the energy distribution in the spectrum of black-body radiation. Hence deduce Wien's displacement law.</li><li>Derive and discuss Rayleigh–Jeans' formula for the distribution of energy in the spectrum of a black body.</li><li>What is the quantum theory of radiation? Derive Planck's formula for the energy distribution in the spectrum of a black body at absolute temperature $T$. Show that Wien's and Rayleigh–Jeans' formulae are particular cases of Planck's formula.</li><li>Write down the Stefan–Boltzmann law of radiation and derive it from Planck's formula.</li><li>Write notes on: (i) Kirchhoff's law and its applications in spectroscopy and astrophysics; (ii) the Stefan–Boltzmann law; (iii) the black body; (iv) Wien's displacement law; (v) the Rayleigh–Jeans law; (vi) Planck's law of radiation.</li></ol><p><em>Numerical problems:</em></p><ol start="16"><li>Calculate the radiant emittance of a black body at (i) 200 K and (ii) 2000 K. ($\sigma=5.672\times10^{-8}$ SI.) _[Ans. (i) 90.75 W m$^{-2}$; (ii) 907.5 kW m$^{-2}$]_</li><li>Two ideal black bodies $A$ and $B$ at 127 °C and 227 °C are placed in an evacuated enclosure whose blackened walls are at 27 °C. Compare their rates of cooling. _[Ans. $A:B=175:544$]_</li><li>Calculate the energy radiated per minute from the filament of an incandescent lamp at 3000 K if its surface area is $10^{-4}\ \text{m}^2$ and its relative emittance is 0.425. ($\sigma=5.67\times10^{-8}$ SI.) <em>[Ans. 11 710 J]</em></li><li>A small blackened copper sphere of diameter 2 cm is maintained at 127 °C in surroundings at 27 °C. What is the net heat radiated by the sphere in one minute, in calories? ($\sigma=5.67\times10^{-8}$ SI; $J=4.2\ \text{J cal}^{-1}$.) <em>[Ans. ≈ 18 cal]</em></li><li>The relative emittance of tungsten is about 0.70. A tungsten sphere of area $5\times10^{-4}\ \text{m}^2$ is suspended inside a large evacuated enclosure whose walls are at 300 K. What power input is needed to maintain it at 3000 K? Conduction along the supports is negligible. ($\sigma=5.672\times10^{-8}$ SI.) <em>[Ans. 1609 W]</em></li><li>Calculate the maximum net rate of loss of heat by radiation from a sphere of radius 10 cm at 2000 °C when the surroundings are at 20 °C. <em>[Printed answer: 72.7 cal/s — see Editorial notes]</em></li><li>Deduce the temperature at which a black body loses thermal energy at the rate of 1 W cm$^{-2}$. ($\sigma=5.672\times10^{-8}$ SI.) <em>[Ans. 648 K]</em></li><li>An aluminium foil of relative emittance 0.2 is placed between two concentric spheres at 300 K and 200 K. Calculate the temperature of the foil in the steady state, and the rate of energy transfer between one of the spheres and the foil. Assume the spheres are perfect black bodies. ($\sigma=5.672\times10^{-8}$ SI.) _[Ans. 263.8 K; ≈ 36.9 W m$^{-2}$]_</li><li>Calculate the wavelength corresponding to the maximum in the spectral distribution of the Sun, assuming it radiates as a black body at 6000 K. _[Ans. $4.83\times10^{-7}$ m]_</li><li>An iron furnace radiates $7.65\times10^{4}$ calories per hour through an opening of cross-section $10^{-4}\ \text{m}^2$. If the relative emittance of the furnace is 0.40, calculate its temperature. <em>[Ans. 2500 K]</em></li><li>The wavelengths of maximum emission were found to be: |Temperature (K)|723|903|1094|1460|1646| |---|---|---|---|---|---| |$\lambda_m$ (µm)|4.08|3.28|2.71|2.04|1.78| Show that the results agree with Wien's displacement law. _[Hint: $\lambda_mT\approx2.9\text{–}3.0\times10^{3}\ \mu\text{m K}$ for every column.]_</li></ol>
</div>

` };
