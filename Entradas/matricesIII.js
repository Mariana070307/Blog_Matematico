contenidoEntrada = `
<section>
<h2>Sistemas de ecuaciones</h2>
<p>Un sistema de ecuaciones lineales se puede escribir en forma matricial como <strong>A·X = B</strong>, donde A es la matriz de coeficientes, X la columna de incógnitas y B la columna de términos independientes.</p>
<h4>Ejemplo:</h4>
<ul>
<li>x + y + z = 6</li>
<li>2x − y + z = 3</li>
<li>x + 2y − z = 2</li>
</ul>
<div class="eq"><table class="matriz"><tr><td>1</td><td>1</td><td>1</td></tr><tr><td>2</td><td>−1</td><td>1</td></tr><tr><td>1</td><td>2</td><td>−1</td></tr></table><table class="matriz"><tr><td>x</td></tr><tr><td>y</td></tr><tr><td>z</td></tr></table><span>=</span><table class="matriz"><tr><td>6</td></tr><tr><td>3</td></tr><tr><td>2</td></tr></table></div>

<h2>Matriz expandida (aumentada)</h2>
<p>Es la matriz de coeficientes junto con la columna de términos independientes, separadas por una barra. Se escribe [A | B].</p>
<div class="eq"><table class="matriz"><tr><td>1</td><td>1</td><td>1</td><td class="barra">6</td></tr><tr><td>2</td><td>−1</td><td>1</td><td class="barra">3</td></tr><tr><td>1</td><td>2</td><td>−1</td><td class="barra">2</td></tr></table></div>

<h2>Método de Gauss</h2>
<p>Se usan operaciones entre filas (intercambiar filas, multiplicar una fila por un número distinto de 0, sumar a una fila un múltiplo de otra) hasta obtener <strong>ceros debajo de la diagonal principal</strong>. Después se despeja desde la última ecuación hacia arriba.</p>
<p><strong>Paso 1:</strong> R2 ← R2 − 2R1 y R3 ← R3 − R1</p>
<div class="eq"><table class="matriz"><tr><td>1</td><td>1</td><td>1</td><td class="barra">6</td></tr><tr><td>0</td><td>−3</td><td>−1</td><td class="barra">−9</td></tr><tr><td>0</td><td>1</td><td>−2</td><td class="barra">−4</td></tr></table></div>
<p><strong>Paso 2:</strong> se intercambian R2 y R3</p>
<div class="eq"><table class="matriz"><tr><td>1</td><td>1</td><td>1</td><td class="barra">6</td></tr><tr><td>0</td><td>1</td><td>−2</td><td class="barra">−4</td></tr><tr><td>0</td><td>−3</td><td>−1</td><td class="barra">−9</td></tr></table></div>
<p><strong>Paso 3:</strong> R3 ← R3 + 3R2</p>
<div class="eq"><table class="matriz"><tr><td>1</td><td>1</td><td>1</td><td class="barra">6</td></tr><tr><td>0</td><td>1</td><td>−2</td><td class="barra">−4</td></tr><tr><td>0</td><td>0</td><td>−7</td><td class="barra">−21</td></tr></table></div>
<p><strong>Sustitución hacia atrás:</strong></p>
<ul>
<li>−7z = −21, entonces z = 3</li>
<li>y − 2z = −4, entonces y = −4 + 6 = 2</li>
<li>x + y + z = 6, entonces x = 6 − 2 − 3 = 1</li>
</ul>
<p>Solución: <strong>x = 1, y = 2, z = 3</strong>.</p>

<h2>Método de Gauss-Jordan</h2>
<p>Continúa el método de Gauss hasta obtener la <strong>matriz identidad</strong> a la izquierda de la barra. La solución se lee directamente en la última columna, sin sustituir.</p>
<p>Partiendo del Paso 3 anterior:</p>
<p><strong>Paso 4:</strong> R3 ← R3 / (−7)</p>
<div class="eq"><table class="matriz"><tr><td>1</td><td>1</td><td>1</td><td class="barra">6</td></tr><tr><td>0</td><td>1</td><td>−2</td><td class="barra">−4</td></tr><tr><td>0</td><td>0</td><td>1</td><td class="barra">3</td></tr></table></div>
<p><strong>Paso 5:</strong> R2 ← R2 + 2R3 y R1 ← R1 − R3</p>
<div class="eq"><table class="matriz"><tr><td>1</td><td>1</td><td>0</td><td class="barra">3</td></tr><tr><td>0</td><td>1</td><td>0</td><td class="barra">2</td></tr><tr><td>0</td><td>0</td><td>1</td><td class="barra">3</td></tr></table></div>
<p><strong>Paso 6:</strong> R1 ← R1 − R2</p>
<div class="eq"><table class="matriz"><tr><td>1</td><td>0</td><td>0</td><td class="barra">1</td></tr><tr><td>0</td><td>1</td><td>0</td><td class="barra">2</td></tr><tr><td>0</td><td>0</td><td>1</td><td class="barra">3</td></tr></table></div>
<p>Se lee directamente: x = 1, y = 2, z = 3.</p>

<h4>Tipos de solución:</h4>
<ul>
<li><strong>Única:</strong> se llega a la identidad.</li>
<li><strong>Infinitas:</strong> queda una fila de ceros completa (0 0 0 | 0).</li>
<li><strong>Sin solución:</strong> aparece una fila como (0 0 0 | k) con k distinto de 0.</li>
</ul>
</section>`;