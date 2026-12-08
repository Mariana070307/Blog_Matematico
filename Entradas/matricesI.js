contenidoEntrada = `
<section>
<h2>Definición</h2>
<p>Una matriz es un arreglo rectangular de números ordenados en <strong>filas</strong> (horizontales) y <strong>columnas</strong> (verticales). Su <strong>orden</strong> se escribe m × n: m filas y n columnas. Cada número es un elemento y se nombra a<sub>ij</sub>: fila i, columna j.</p>
<h4>Ejemplo:</h4>
<div class="eq"><span>A =</span><table class="matriz"><tr><td>1</td><td>2</td><td>3</td></tr><tr><td>4</td><td>5</td><td>6</td></tr></table></div>
<p>A es de orden 2 × 3 y a<sub>23</sub> = 6.</p>

<h2>Tipos de matrices</h2>
<table>
<tr><th>Tipo</th><th>Descripción</th></tr>
<tr><td>Fila</td><td>Tiene una sola fila (orden 1 × n).</td></tr>
<tr><td>Columna</td><td>Tiene una sola columna (orden m × 1).</td></tr>
<tr><td>Cuadrada</td><td>Tiene el mismo número de filas y de columnas (n × n).</td></tr>
<tr><td>Nula</td><td>Todos sus elementos son 0.</td></tr>
<tr><td>Diagonal</td><td>Cuadrada, con elementos distintos de 0 solo en la diagonal principal.</td></tr>
<tr><td>Identidad (I)</td><td>Diagonal con unos en la diagonal principal y ceros en el resto.</td></tr>
<tr><td>Triangular superior</td><td>Cuadrada, con ceros debajo de la diagonal principal.</td></tr>
<tr><td>Triangular inferior</td><td>Cuadrada, con ceros arriba de la diagonal principal.</td></tr>
<tr><td>Simétrica</td><td>Cuadrada, cumple A = A<sup>T</sup>.</td></tr>
</table>
<h4>Ejemplos:</h4>
<div class="eq"><span>Identidad 3 × 3:</span><table class="matriz"><tr><td>1</td><td>0</td><td>0</td></tr><tr><td>0</td><td>1</td><td>0</td></tr><tr><td>0</td><td>0</td><td>1</td></tr></table><span>Triangular superior:</span><table class="matriz"><tr><td>2</td><td>5</td><td>1</td></tr><tr><td>0</td><td>3</td><td>4</td></tr><tr><td>0</td><td>0</td><td>6</td></tr></table></div>
<h2>Suma y resta</h2>
<p>Solo se pueden sumar o restar matrices del <strong>mismo orden</strong>. Se suman o restan los elementos que ocupan la misma posición.</p>
<h4>Ejemplo:</h4>
<div class="eq"><span>A =</span><table class="matriz"><tr><td>1</td><td>2</td></tr><tr><td>3</td><td>4</td></tr></table><span>B =</span><table class="matriz"><tr><td>5</td><td>6</td></tr><tr><td>7</td><td>8</td></tr></table></div><div class="eq"><span>A + B =</span><table class="matriz"><tr><td>1 + 5</td><td>2 + 6</td></tr><tr><td>3 + 7</td><td>4 + 8</td></tr></table><span>=</span><table class="matriz"><tr><td>6</td><td>8</td></tr><tr><td>10</td><td>12</td></tr></table></div><div class="eq"><span>A − B =</span><table class="matriz"><tr><td>1 − 5</td><td>2 − 6</td></tr><tr><td>3 − 7</td><td>4 − 8</td></tr></table><span>=</span><table class="matriz"><tr><td>−4</td><td>−4</td></tr><tr><td>−4</td><td>−4</td></tr></table></div>
<h2>Multiplicación escalar</h2>
<p>Un escalar k (un número) multiplica a <strong>todos</strong> los elementos de la matriz.</p>
<h4>Ejemplo:</h4>
<div class="eq"><span>3 ·</span><table class="matriz"><tr><td>1</td><td>−2</td></tr><tr><td>0</td><td>4</td></tr></table><span>=</span><table class="matriz"><tr><td>3·1</td><td>3·(−2)</td></tr><tr><td>3·0</td><td>3·4</td></tr></table><span>=</span><table class="matriz"><tr><td>3</td><td>−6</td></tr><tr><td>0</td><td>12</td></tr></table></div>
<h2>Multiplicación matricial</h2>
<p>Se puede multiplicar A · B solo si el <strong>número de columnas de A es igual al número de filas de B</strong>. Si A es de orden m × n y B es de orden n × p, el resultado es de orden m × p.</p>
<p>Cada elemento c<sub>ij</sub> se obtiene multiplicando la fila i de A por la columna j de B, y sumando los productos.</p>
<h4>Ejemplo:</h4>
<div class="eq"><span>A =</span><table class="matriz"><tr><td>1</td><td>2</td></tr><tr><td>3</td><td>4</td></tr></table><span>B =</span><table class="matriz"><tr><td>5</td><td>6</td></tr><tr><td>7</td><td>8</td></tr></table></div><div class="eq"><span>A·B =</span><table class="matriz"><tr><td>1·5 + 2·7</td><td>1·6 + 2·8</td></tr><tr><td>3·5 + 4·7</td><td>3·6 + 4·8</td></tr></table><span>=</span><table class="matriz"><tr><td>19</td><td>22</td></tr><tr><td>43</td><td>50</td></tr></table></div>
<p>La multiplicación de matrices <strong>no es conmutativa</strong>: en general A·B ≠ B·A.</p>

<h2>Transpuesta</h2>
<p>La transpuesta de A, escrita A<sup>T</sup>, se obtiene intercambiando filas por columnas: la fila i de A pasa a ser la columna i de A<sup>T</sup>.</p>
<h4>Ejemplo:</h4>
<div class="eq"><span>A =</span><table class="matriz"><tr><td>1</td><td>2</td><td>3</td></tr><tr><td>4</td><td>5</td><td>6</td></tr></table><span>→ A<sup>T</sup> =</span><table class="matriz"><tr><td>1</td><td>4</td></tr><tr><td>2</td><td>5</td></tr><tr><td>3</td><td>6</td></tr></table></div>
<h4>Propiedades:</h4>
<ul>
<li>(A<sup>T</sup>)<sup>T</sup> = A</li>
<li>(A + B)<sup>T</sup> = A<sup>T</sup> + B<sup>T</sup></li>
<li>(k·A)<sup>T</sup> = k·A<sup>T</sup></li>
<li>(A·B)<sup>T</sup> = B<sup>T</sup>·A<sup>T</sup></li>
</ul>

<h2>Inversa (2 × 2)</h2>
<p>La inversa de A, escrita A<sup>-1</sup>, cumple A·A<sup>-1</sup> = A<sup>-1</sup>·A = I. Solo existe si el determinante es distinto de 0.</p>
<h4>Fórmula:</h4>
<div class="eq"><span>A =</span><table class="matriz"><tr><td>a</td><td>b</td></tr><tr><td>c</td><td>d</td></tr></table><span>→ A<sup>-1</sup> = 1/(ad − bc) ·</span><table class="matriz"><tr><td>d</td><td>−b</td></tr><tr><td>−c</td><td>a</td></tr></table></div>
<h4>Ejemplo:</h4>
<div class="eq"><span>A =</span><table class="matriz"><tr><td>4</td><td>7</td></tr><tr><td>2</td><td>6</td></tr></table></div>
<ol>
<li>Determinante: 4·6 − 7·2 = 24 − 14 = 10 (distinto de 0, sí tiene inversa).</li>
<li>Se intercambian los elementos de la diagonal principal y se cambia el signo de los otros dos.</li>
<li>Se multiplica por 1/10.</li>
</ol>
<div class="eq"><span>A<sup>-1</sup> = 1/10 ·</span><table class="matriz"><tr><td>6</td><td>−7</td></tr><tr><td>−2</td><td>4</td></tr></table><span>=</span><table class="matriz"><tr><td>0.6</td><td>−0.7</td></tr><tr><td>−0.2</td><td>0.4</td></tr></table></div>
</section>`;