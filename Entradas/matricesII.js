contenidoEntrada = `
<section>
<h2>Determinantes</h2>
<p>El determinante es un número que se asocia a cada matriz <strong>cuadrada</strong>. Se escribe det(A) o |A|. Si det(A) = 0, la matriz es <strong>singular</strong> y no tiene inversa.</p>

<meta charset="utf-8">
<style>
  .det { display: flex; align-items: center; flex-wrap: wrap; gap: .5em; margin: 1em 0; font-size: 1.2em; }
  .det-matriz {
    display: inline-grid;
    grid-template-columns: repeat(2, 2.5em);
    row-gap: .5em;
    padding: .3em 0;
    text-align: center;
    font-style: italic;
    border-left: 2px solid currentColor;
    border-right: 2px solid currentColor;
  }
</style>

<h2>Determinante 2 × 2</h2>
<p>Se multiplican los elementos de la diagonal principal y se resta el producto de la diagonal secundaria.</p>

<div class="det">
  <span>|<i>A</i>| =</span>
  <span class="det-matriz">
    <span>a</span><span>b</span>
    <span>c</span><span>d</span>
  </span>
  <span>= <i>a·d</i> − <i>b·c</i></span>
</div>

<h2>Determinante 3 × 3 (Regla de Sarrus)</h2>
<ol>
<li>Se copian a la derecha las dos primeras columnas.</li>
<li>Se suman los productos de las tres diagonales que bajan (de izquierda a derecha).</li>
<li>Se restan los productos de las tres diagonales que suben.</li>
</ol>
<h4>Ejemplo:</h4>
<meta charset="utf-8">
<style>
  .mat { display: flex; align-items: center; gap: .5em; margin: 1em 0; font-size: 1.2em; }
  .mat-cuerpo {
    display: inline-grid;
    grid-template-columns: repeat(3, 2.5em);
    row-gap: .5em;
    padding: .3em .1em;
    text-align: center;
    border: 2px solid currentColor;
    border-width: 0 2px;
    /* remates de los corchetes */
    background:
      linear-gradient(currentColor, currentColor) top left,
      linear-gradient(currentColor, currentColor) top right,
      linear-gradient(currentColor, currentColor) bottom left,
      linear-gradient(currentColor, currentColor) bottom right;
    background-size: .4em 2px;
    background-repeat: no-repeat;
  }
</style>

<h3>Ejemplo:</h3>
<div class="mat">
  <span><i>A</i> =</span>
  <span class="mat-cuerpo">
    <span>2</span><span>1</span><span>3</span>
    <span>0</span><span>4</span><span>1</span>
    <span>5</span><span>2</span><span>1</span>
  </span>
</div>
<ul>
<li>Diagonales que bajan: 2·4·1 + 1·1·5 + 3·0·2 = 8 + 5 + 0 = 13</li>
<li>Diagonales que suben: 3·4·5 + 2·1·2 + 1·0·1 = 60 + 4 + 0 = 64</li>
<li>|A| = 13 − 64 = <strong>−51</strong></li>
</ul>
<p>La regla de Sarrus solo sirve para matrices 3 × 3.</p>

<h2>Cofactores (matrices n × n)</h2>
<p>El <strong>menor</strong> M<sub>ij</sub> es el determinante de la matriz que queda al eliminar la fila i y la columna j. El <strong>cofactor</strong> es:</p>
<p>C<sub>ij</sub> = (−1)<sup>i+j</sup> · M<sub>ij</sub></p>
<p>Los signos (−1)<sup>i+j</sup> forman un patrón de tablero:</p>
<div class="eq"><table class="matriz"><tr><td>+</td><td>−</td><td>+</td></tr><tr><td>−</td><td>+</td><td>−</td></tr><tr><td>+</td><td>−</td><td>+</td></tr></table></div>
<p>El determinante se calcula desarrollando por cualquier fila o columna:</p>
<p>|A| = a<sub>i1</sub>C<sub>i1</sub> + a<sub>i2</sub>C<sub>i2</sub> + ... + a<sub>in</sub>C<sub>in</sub></p>
<p>Conviene elegir la fila o columna con más ceros.</p>
<h4>Ejemplo (misma matriz, desarrollando por la fila 1):</h4>
<ul>
<li>C<sub>11</sub> = + (4·1 − 1·2) = 2</li>
<li>C<sub>12</sub> = − (0·1 − 1·5) = 5</li>
<li>C<sub>13</sub> = + (0·2 − 4·5) = −20</li>
<li>|A| = 2·2 + 1·5 + 3·(−20) = 4 + 5 − 60 = <strong>−51</strong></li>
</ul>
<p>Coincide con el resultado de Sarrus.</p>
</section>`;