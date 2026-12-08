contenidoEntrada = `
<section>
<h2>Matriz inversa (n × n)</h2>
<p>Una matriz cuadrada A tiene inversa A<sup>-1</sup> si cumple A·A<sup>-1</sup> = I. Existe solo cuando det(A) ≠ 0. Hay dos métodos principales.</p>

<h3>Método 1: Gauss-Jordan</h3>
<ol>
<li>Se escribe la matriz [A | I].</li>
<li>Se aplican operaciones entre filas hasta que A se convierta en I.</li>
<li>Lo que queda a la derecha es A<sup>-1</sup>: [I | A<sup>-1</sup>].</li>
</ol>
<h4>Ejemplo:</h4>
<div class="eq"><span>A =</span><table class="matriz"><tr><td>2</td><td>1</td></tr><tr><td>5</td><td>3</td></tr></table></div><div class="eq"><table class="matriz"><tr><td>2</td><td>1</td><td class="barra">1</td><td>0</td></tr><tr><td>5</td><td>3</td><td class="barra">0</td><td>1</td></tr></table></div>
<ul>
<li>R1 ← R1 / 2</li>
</ul>
<div class="eq"><table class="matriz"><tr><td>1</td><td>1/2</td><td class="barra">1/2</td><td>0</td></tr><tr><td>5</td><td>3</td><td class="barra">0</td><td>1</td></tr></table></div>
<ul>
<li>R2 ← R2 − 5R1</li>
</ul>
<div class="eq"><table class="matriz"><tr><td>1</td><td>1/2</td><td class="barra">1/2</td><td>0</td></tr><tr><td>0</td><td>1/2</td><td class="barra">−5/2</td><td>1</td></tr></table></div>
<ul>
<li>R2 ← 2R2</li>
</ul>
<div class="eq"><table class="matriz"><tr><td>1</td><td>1/2</td><td class="barra">1/2</td><td>0</td></tr><tr><td>0</td><td>1</td><td class="barra">−5</td><td>2</td></tr></table></div>
<ul>
<li>R1 ← R1 − (1/2)R2</li>
</ul>
<div class="eq"><table class="matriz"><tr><td>1</td><td>0</td><td class="barra">3</td><td>−1</td></tr><tr><td>0</td><td>1</td><td class="barra">−5</td><td>2</td></tr></table></div><div class="eq"><span>A<sup>-1</sup> =</span><table class="matriz"><tr><td>3</td><td>−1</td></tr><tr><td>−5</td><td>2</td></tr></table></div>

<h3>Método 2: Matriz adjunta</h3>
<p>A<sup>-1</sup> = 1/det(A) · adj(A), donde adj(A) es la <strong>transpuesta de la matriz de cofactores</strong>.</p>
<h4>Ejemplo:</h4>
<div class="eq"><span>A =</span><table class="matriz"><tr><td>1</td><td>2</td><td>3</td></tr><tr><td>0</td><td>1</td><td>4</td></tr><tr><td>5</td><td>6</td><td>0</td></tr></table></div>
<ol>
<li>Determinante: |A| = 1(0 − 24) − 2(0 − 20) + 3(0 − 5) = −24 + 40 − 15 = 1</li>
<li>Matriz de cofactores:</li>
</ol>
<div class="eq"><table class="matriz"><tr><td>−24</td><td>20</td><td>−5</td></tr><tr><td>18</td><td>−15</td><td>4</td></tr><tr><td>5</td><td>−4</td><td>1</td></tr></table></div>
<ol start="3">
<li>Se transpone para obtener la adjunta:</li>
</ol>
<div class="eq"><span>adj(A) =</span><table class="matriz"><tr><td>−24</td><td>18</td><td>5</td></tr><tr><td>20</td><td>−15</td><td>−4</td></tr><tr><td>−5</td><td>4</td><td>1</td></tr></table></div>
<ol start="4">
<li>Como |A| = 1, la inversa es igual a la adjunta:</li>
</ol>
<div class="eq"><span>A<sup>-1</sup> =</span><table class="matriz"><tr><td>−24</td><td>18</td><td>5</td></tr><tr><td>20</td><td>−15</td><td>−4</td></tr><tr><td>−5</td><td>4</td><td>1</td></tr></table></div>

<h2>Regla de Cramer</h2>
<p>Para un sistema A·X = B con det(A) ≠ 0, cada incógnita se calcula como:</p>
<p>x<sub>i</sub> = det(A<sub>i</sub>) / det(A)</p>
<p>donde A<sub>i</sub> es la matriz A con su columna i reemplazada por la columna B.</p>
<h4>Ejemplo (el sistema de Matrices III):</h4>
<ul>
<li>x + y + z = 6</li>
<li>2x − y + z = 3</li>
<li>x + 2y − z = 2</li>
</ul>
<ul>
<li>|A| = 7</li>
<li>|A<sub>x</sub>| = 7, entonces x = 7/7 = 1</li>
<li>|A<sub>y</sub>| = 14, entonces y = 14/7 = 2</li>
<li>|A<sub>z</sub>| = 21, entonces z = 21/7 = 3</li>
</ul>
<p>Se obtiene la misma solución que con Gauss: x = 1, y = 2, z = 3. Si |A| = 0, la regla de Cramer no se puede aplicar.</p>

<h2>Ecuaciones cuadráticas</h2>
<p>Tienen la forma <strong>ax<sup>2</sup> + bx + c = 0</strong>, con a ≠ 0. Se resuelven con la fórmula general:</p>
<p>x = (−b ± √(b<sup>2</sup> − 4ac)) / (2a)</p>
<p>La expresión D = b<sup>2</sup> − 4ac se llama <strong>discriminante</strong> e indica cuántas soluciones reales hay:</p>
<ul>
<li>D &gt; 0: dos soluciones reales distintas.</li>
<li>D = 0: una solución real (doble).</li>
<li>D &lt; 0: no hay soluciones reales.</li>
</ul>
<h4>Ejemplos:</h4>
<table>
<tr><th>Ecuación</th><th>Discriminante</th><th>Soluciones</th></tr>
<tr><td>x<sup>2</sup> − 5x + 6 = 0</td><td>25 − 24 = 1</td><td>x = (5 ± 1)/2, entonces x = 3 y x = 2</td></tr>
<tr><td>x<sup>2</sup> − 6x + 9 = 0</td><td>36 − 36 = 0</td><td>x = 6/2 = 3</td></tr>
<tr><td>x<sup>2</sup> + 2x + 5 = 0</td><td>4 − 20 = −16</td><td>Sin soluciones reales</td></tr>
</table>

<h2>Ecuaciones matriciales</h2>
<p>Son ecuaciones donde la incógnita X es una matriz. Se resuelven multiplicando por la inversa, siempre <strong>del mismo lado</strong> en ambos miembros, porque el producto de matrices no es conmutativo.</p>
<table>
<tr><th>Ecuación</th><th>Solución</th></tr>
<tr><td>A·X = B</td><td>X = A<sup>-1</sup>·B</td></tr>
<tr><td>X·A = B</td><td>X = B·A<sup>-1</sup></td></tr>
<tr><td>A·X + B = C</td><td>X = A<sup>-1</sup>·(C − B)</td></tr>
</table>
<h4>Ejemplo: A·X = B</h4>
<div class="eq"><span>A =</span><table class="matriz"><tr><td>2</td><td>1</td></tr><tr><td>5</td><td>3</td></tr></table><span>B =</span><table class="matriz"><tr><td>1</td><td>2</td></tr><tr><td>3</td><td>4</td></tr></table></div>
<p>Del ejemplo anterior, A<sup>-1</sup> es:</p>
<div class="eq"><table class="matriz"><tr><td>3</td><td>−1</td></tr><tr><td>−5</td><td>2</td></tr></table></div>
<p>Entonces X = A<sup>-1</sup>·B:</p>
<div class="eq"><span>X =</span><table class="matriz"><tr><td>3</td><td>−1</td></tr><tr><td>−5</td><td>2</td></tr></table><span>·</span><table class="matriz"><tr><td>1</td><td>2</td></tr><tr><td>3</td><td>4</td></tr></table><span>=</span><table class="matriz"><tr><td>0</td><td>2</td></tr><tr><td>1</td><td>−2</td></tr></table></div>
<p>Verificación: A·X = B.</p>
<div class="eq"><table class="matriz"><tr><td>2</td><td>1</td></tr><tr><td>5</td><td>3</td></tr></table><span>·</span><table class="matriz"><tr><td>0</td><td>2</td></tr><tr><td>1</td><td>−2</td></tr></table><span>=</span><table class="matriz"><tr><td>1</td><td>2</td></tr><tr><td>3</td><td>4</td></tr></table></div>
</section>`;