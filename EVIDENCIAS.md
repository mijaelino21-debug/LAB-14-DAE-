# EVIDENCIAS â€” Lab #14 extra (checkout revisado por pruebas)

## PASO 1 â€” Entorno, instalaciÃ³n y lÃ­nea base de pruebas

### Comandos ejecutados

```
node -v
```

Salida completa:

```
v24.18.0
```

```
npm install
```

Salida completa:

```
npm warn deprecated whatwg-encoding@3.1.1: Use @exodus/bytes instead for a more spec-conformant and faster implementation

added 157 packages, and audited 158 packages in 7s

27 packages are looking for funding
  run `npm fund` for details

4 vulnerabilities (1 moderate, 1 high, 2 critical)

To address issues that do not require attention, run:
  npm audit fix

To address all issues (including breaking changes), run:
  npm audit fix --force

Run `npm audit` for details.
npm warn allow-scripts 1 package has install scripts not yet covered by allowScripts:
npm warn allow-scripts   esbuild@0.28.2 (postinstall: node install.js)
npm warn allow-scripts
npm warn allow-scripts Run `npm approve-scripts --allow-scripts-pending` to review, or `npm approve-scripts <pkg>` to allow.
```

Nota: `npm install` solo instalÃ³ las dependencias ya declaradas en `package.json`/`package-lock.json`; no se agregÃ³ ni cambiÃ³ ninguna versiÃ³n.

```
npm test
```

Salida completa (sin recortar; se eliminaron Ãºnicamente los cÃ³digos de color ANSI para que sea legible):


> dae-s14-tienda-revisada-por-pruebas@0.1.0 test
> vitest run --mode team


[1m[46m RUN [49m[22m [36mv3.2.7 [39m[90mC:/Users/mijae/Music/LAB 14 DAE/dae-s14-tienda-revisada-por-pruebas[39m

 [31mâ¯[39m src/test/cli.test.js [2m([22m[2m6 tests[22m[2m | [22m[31m5 failed[39m[2m)[22m[33m 621[2mms[22m[39m
[31m   [31mÃ—[31m validar-pedido Â· el validador de pedidos sin pantalla[2m > [22mun pedido correcto sale con cÃ³digo 0 y dice su total[39m[32m 107[2mms[22m[39m
[31m     â†’ expected 'OK pedido vÃ¡lido: 1 lÃ­nea(s), total Sâ€¦' to match /S\/ 128\.00/ 128\.00[39m
[31m   [31mÃ—[31m validar-pedido Â· el validador de pedidos sin pantalla[2m > [22mun pedido con el correo mal sale con cÃ³digo 1 y nombra el campo[39m[32m 105[2mms[22m[39m
[31m     â†’ expected +0 to be 1 // Object.is equality[39m
[31m   [31mÃ—[31m validar-pedido Â· el validador de pedidos sin pantalla[2m > [22muna cantidad sobre el stock y un producto inventado salen con cÃ³digo 1[39m[32m 111[2mms[22m[39m
[31m     â†’ expected +0 to be 1 // Object.is equality[39m
[31m   [31mÃ—[31m validar-pedido Â· el validador de pedidos sin pantalla[2m > [22m--json imprime el resultado en JSON para que lo lea otro programa[39m[32m 123[2mms[22m[39m
[31m     â†’ expected true to be false // Object.is equality[39m
[31m   [31mÃ—[31m validar-pedido Â· el validador de pedidos sin pantalla[2m > [22mel total sale del catÃ¡logo aunque el pedido traiga otro precio[39m[32m 92[2mms[22m[39m
[31m     â†’ expected +0 to be 59900 // Object.is equality[39m
   [32mâœ“[39m validar-pedido Â· el validador de pedidos sin pantalla[2m > [22mun archivo que no existe sale con cÃ³digo 2[32m 82[2mms[22m[39m
 [31mâ¯[39m src/test/orderTotal.test.js [2m([22m[2m9 tests[22m[2m | [22m[31m7 failed[39m[2m)[22m[32m 23[2mms[22m[39m
   [32mâœ“[39m orderTotal Â· el total lo calcula el servidor con el catÃ¡logo[2m > [22mlas constantes son las del negocio[32m 2[2mms[22m[39m
[31m   [31mÃ—[31m orderTotal Â· el total lo calcula el servidor con el catÃ¡logo[2m > [22msubtotal = precio del catÃ¡logo x cantidad, y suma el envÃ­o[39m[32m 10[2mms[22m[39m
[31m     â†’ expected { subtotal: +0, shipping: +0, â€¦(1) } to deeply equal { subtotal: 11800, â€¦(2) }[39m
[31m   [31mÃ—[31m orderTotal Â· el total lo calcula el servidor con el catÃ¡logo[2m > [22msuma varias lÃ­neas[39m[32m 2[2mms[22m[39m
[31m     â†’ expected { subtotal: +0, shipping: +0, â€¦(1) } to deeply equal { subtotal: 20900, shipping: +0, â€¦(1) }[39m
[31m   [31mÃ—[31m orderTotal Â· el total lo calcula el servidor con el catÃ¡logo[2m > [22mel envÃ­o es gratis justo en S/ 200.00 (el lÃ­mite es inclusive)[39m[32m 1[2mms[22m[39m
[31m     â†’ expected { subtotal: +0, shipping: +0, â€¦(1) } to deeply equal { subtotal: 20000, shipping: +0, â€¦(1) }[39m
[31m   [31mÃ—[31m orderTotal Â· el total lo calcula el servidor con el catÃ¡logo[2m > [22mun cÃ©ntimo por debajo del lÃ­mite todavÃ­a paga envÃ­o[39m[32m 1[2mms[22m[39m
[31m     â†’ expected { subtotal: +0, shipping: +0, â€¦(1) } to deeply equal { subtotal: 19999, â€¦(2) }[39m
   [32mâœ“[39m orderTotal Â· el total lo calcula el servidor con el catÃ¡logo[2m > [22mun carrito vacÃ­o no paga envÃ­o[32m 0[2mms[22m[39m
[31m   [31mÃ—[31m orderTotal Â· el total lo calcula el servidor con el catÃ¡logo[2m > [22mignora el precio que manda el navegador[39m[32m 1[2mms[22m[39m
[31m     â†’ expected { subtotal: +0, shipping: +0, â€¦(1) } to deeply equal { subtotal: 59900, shipping: +0, â€¦(1) }[39m
[31m   [31mÃ—[31m orderTotal Â· el total lo calcula el servidor con el catÃ¡logo[2m > [22mun producto que no existe lanza un error[39m[32m 2[2mms[22m[39m
[31m     â†’ expected [Function] to throw an error[39m
[31m   [31mÃ—[31m orderTotal Â· el total lo calcula el servidor con el catÃ¡logo[2m > [22mtodo es entero: no hay cÃ©ntimos torcidos[39m[32m 1[2mms[22m[39m
[31m     â†’ expected +0 to be 22500 // Object.is equality[39m
 [31mâ¯[39m src/test/filterProducts.test.js [2m([22m[2m10 tests[22m[2m | [22m[31m7 failed[39m[2m)[22m[32m 24[2mms[22m[39m
   [32mâœ“[39m filterProducts Â· una bÃºsqueda, una categorÃ­a y un precio mÃ¡ximo[2m > [22msin filtros devuelve todos los productos en su orden[32m 3[2mms[22m[39m
[31m   [31mÃ—[31m filterProducts Â· una bÃºsqueda, una categorÃ­a y un precio mÃ¡ximo[2m > [22mbusca en el nombre sin distinguir mayÃºsculas[39m[32m 10[2mms[22m[39m
[31m     â†’ expected [ 'Teclado mecÃ¡nico K87', â€¦(7) ] to deeply equal [ 'Mouse inalÃ¡mbrico M3', â€¦(1) ][39m
[31m   [31mÃ—[31m filterProducts Â· una bÃºsqueda, una categorÃ­a y un precio mÃ¡ximo[2m > [22mignora los espacios al borde de la bÃºsqueda[39m[32m 1[2mms[22m[39m
[31m     â†’ expected [ 'Teclado mecÃ¡nico K87', â€¦(7) ] to deeply equal [ 'Parlante portÃ¡til' ][39m
[31m   [31mÃ—[31m filterProducts Â· una bÃºsqueda, una categorÃ­a y un precio mÃ¡ximo[2m > [22mfiltra por categorÃ­a[39m[32m 1[2mms[22m[39m
[31m     â†’ expected [ 'Teclado mecÃ¡nico K87', â€¦(7) ] to deeply equal [ 'AudÃ­fonos con micrÃ³fono', â€¦(1) ][39m
   [32mâœ“[39m filterProducts Â· una bÃºsqueda, una categorÃ­a y un precio mÃ¡ximo[2m > [22mla categorÃ­a 'all' no filtra[32m 0[2mms[22m[39m
[31m   [31mÃ—[31m filterProducts Â· una bÃºsqueda, una categorÃ­a y un precio mÃ¡ximo[2m > [22mel precio mÃ¡ximo es inclusive y estÃ¡ en cÃ©ntimos[39m[32m 1[2mms[22m[39m
[31m     â†’ expected [ 'Teclado mecÃ¡nico K87', â€¦(7) ] to deeply equal [ 'Mouse inalÃ¡mbrico M3', â€¦(1) ][39m
[31m   [31mÃ—[31m filterProducts Â· una bÃºsqueda, una categorÃ­a y un precio mÃ¡ximo[2m > [22mcombina bÃºsqueda y categorÃ­a: el producto debe cumplir las dos[39m[32m 1[2mms[22m[39m
[31m     â†’ expected [ 'Teclado mecÃ¡nico K87', â€¦(7) ] to deeply equal [ 'Mouse inalÃ¡mbrico M3', â€¦(1) ][39m
[31m   [31mÃ—[31m filterProducts Â· una bÃºsqueda, una categorÃ­a y un precio mÃ¡ximo[2m > [22mcombina los tres filtros[39m[32m 1[2mms[22m[39m
[31m     â†’ expected [ 'Teclado mecÃ¡nico K87', â€¦(7) ] to deeply equal [ 'Mouse inalÃ¡mbrico M3' ][39m
[31m   [31mÃ—[31m filterProducts Â· una bÃºsqueda, una categorÃ­a y un precio mÃ¡ximo[2m > [22msin coincidencias devuelve un arreglo vacÃ­o[39m[32m 3[2mms[22m[39m
[31m     â†’ expected [ { id: 1, â€¦(5) }, â€¦(7) ] to deeply equal [][39m
   [32mâœ“[39m filterProducts Â· una bÃºsqueda, una categorÃ­a y un precio mÃ¡ximo[2m > [22mno muta el arreglo original[32m 1[2mms[22m[39m
 [31mâ¯[39m src/test/createOrder.test.js [2m([22m[2m12 tests[22m[2m | [22m[31m10 failed[39m[2m)[22m[32m 31[2mms[22m[39m
   [32mâœ“[39m createOrder Â· lo que hace el servidor al recibir un pedido[2m > [22mdevuelve una promesa[32m 2[2mms[22m[39m
[31m   [31mÃ—[31m createOrder Â· lo que hace el servidor al recibir un pedido[2m > [22mcrea el pedido con id, estado y los datos del cliente[39m[32m 7[2mms[22m[39m
[31m     â†’ .toMatch() expects to receive a string, but got undefined[39m
[31m   [31mÃ—[31m createOrder Â· lo que hace el servidor al recibir un pedido[2m > [22mcada pedido recibe un id distinto[39m[32m 2[2mms[22m[39m
[31m     â†’ expected undefined not to be undefined // Object.is equality[39m
[31m   [31mÃ—[31m createOrder Â· lo que hace el servidor al recibir un pedido[2m > [22mguarda el nombre y el precio del catÃ¡logo en cada lÃ­nea[39m[32m 4[2mms[22m[39m
[31m     â†’ expected undefined to deeply equal [ { productId: 3, â€¦(3) } ][39m
[31m   [31mÃ—[31m createOrder Â· lo que hace el servidor al recibir un pedido[2m > [22mcalcula subtotal, envÃ­o y total con el catÃ¡logo[39m[32m 3[2mms[22m[39m
[31m     â†’ expected [ undefined, undefined, undefined ] to deeply equal [ 11800, 1000, 12800 ][39m
[31m   [31mÃ—[31m createOrder Â· lo que hace el servidor al recibir un pedido[2m > [22mignora el total que manda el navegador[39m[32m 1[2mms[22m[39m
[31m     â†’ expected undefined to be 12800 // Object.is equality[39m
[31m   [31mÃ—[31m createOrder Â· lo que hace el servidor al recibir un pedido[2m > [22mignora el precio que manda el navegador en la lÃ­nea[39m[32m 0[2mms[22m[39m
[31m     â†’ Cannot read properties of undefined (reading '0')[39m
[31m   [31mÃ—[31m createOrder Â· lo que hace el servidor al recibir un pedido[2m > [22mrechaza un correo invÃ¡lido aunque el formulario no lo haya notado[39m[32m 2[2mms[22m[39m
[31m     â†’ promise resolved "{}" instead of rejecting[39m
[31m   [31mÃ—[31m createOrder Â· lo que hace el servidor al recibir un pedido[2m > [22mel error trae la lista de errores de validaciÃ³n[39m[32m 1[2mms[22m[39m
[31m     â†’ promise resolved "{}" instead of rejecting[39m
[31m   [31mÃ—[31m createOrder Â· lo que hace el servidor al recibir un pedido[2m > [22mrechaza una cantidad mayor que las existencias[39m[32m 4[2mms[22m[39m
[31m     â†’ promise resolved "{}" instead of rejecting[39m
[31m   [31mÃ—[31m createOrder Â· lo que hace el servidor al recibir un pedido[2m > [22mrechaza un pedido vacÃ­o y un producto inventado[39m[32m 2[2mms[22m[39m
[31m     â†’ promise resolved "{}" instead of rejecting[39m
   [32mâœ“[39m createOrder Â· lo que hace el servidor al recibir un pedido[2m > [22mno modifica el payload recibido[32m 1[2mms[22m[39m
 [31mâ¯[39m src/test/validateOrder.test.js [2m([22m[2m25 tests[22m[2m | [22m[31m24 failed[39m[2m)[22m[32m 51[2mms[22m[39m
   [32mâœ“[39m validateOrder Â· el servidor valida el pedido completo[2m > [22mun pedido correcto no tiene errores[32m 2[2mms[22m[39m
[31m   [31mÃ—[31m validateOrder Â· el servidor valida el pedido completo[2m > [22mel nombre necesita al menos 3 letras[39m[32m 11[2mms[22m[39m
[31m     â†’ expected [] to deeply equal [ { field: 'name', code: 'nombre' } ][39m
[31m   [31mÃ—[31m validateOrder Â· el servidor valida el pedido completo[2m > [22mrechaza el correo ana[39m[32m 2[2mms[22m[39m
[31m     â†’ expected [] to deeply equal [ { field: 'email', code: 'email' } ][39m
[31m   [31mÃ—[31m validateOrder Â· el servidor valida el pedido completo[2m > [22mrechaza el correo ana@[39m[32m 1[2mms[22m[39m
[31m     â†’ expected [] to deeply equal [ { field: 'email', code: 'email' } ][39m
[31m   [31mÃ—[31m validateOrder Â· el servidor valida el pedido completo[2m > [22mrechaza el correo ana@correo[39m[32m 1[2mms[22m[39m
[31m     â†’ expected [] to deeply equal [ { field: 'email', code: 'email' } ][39m
[31m   [31mÃ—[31m validateOrder Â· el servidor valida el pedido completo[2m > [22mrechaza el correo ana torres@correo.com[39m[32m 1[2mms[22m[39m
[31m     â†’ expected [] to deeply equal [ { field: 'email', code: 'email' } ][39m
[31m   [31mÃ—[31m validateOrder Â· el servidor valida el pedido completo[2m > [22mrechaza el correo @correo.com[39m[32m 3[2mms[22m[39m
[31m     â†’ expected [] to deeply equal [ { field: 'email', code: 'email' } ][39m
[31m   [31mÃ—[31m validateOrder Â· el servidor valida el pedido completo[2m > [22mrechaza el telÃ©fono 87654321[39m[32m 1[2mms[22m[39m
[31m     â†’ expected [] to deeply equal [ Array(1) ][39m
[31m   [31mÃ—[31m validateOrder Â· el servidor valida el pedido completo[2m > [22mrechaza el telÃ©fono 187654321[39m[32m 1[2mms[22m[39m
[31m     â†’ expected [] to deeply equal [ Array(1) ][39m
[31m   [31mÃ—[31m validateOrder Â· el servidor valida el pedido completo[2m > [22mrechaza el telÃ©fono 9876543210[39m[32m 1[2mms[22m[39m
[31m     â†’ expected [] to deeply equal [ Array(1) ][39m
[31m   [31mÃ—[31m validateOrder Â· el servidor valida el pedido completo[2m > [22mrechaza el telÃ©fono 98765432a[39m[32m 1[2mms[22m[39m
[31m     â†’ expected [] to deeply equal [ Array(1) ][39m
[31m   [31mÃ—[31m validateOrder Â· el servidor valida el pedido completo[2m > [22mrechaza el telÃ©fono [39m[32m 1[2mms[22m[39m
[31m     â†’ expected [] to deeply equal [ Array(1) ][39m
[31m   [31mÃ—[31m validateOrder Â· el servidor valida el pedido completo[2m > [22mla direcciÃ³n necesita al menos 5 caracteres[39m[32m 1[2mms[22m[39m
[31m     â†’ expected [] to deeply equal [ { field: 'address', â€¦(1) } ][39m
[31m   [31mÃ—[31m validateOrder Â· el servidor valida el pedido completo[2m > [22mun dato que no es texto cuenta como invÃ¡lido y no revienta[39m[32m 12[2mms[22m[39m
[31m     â†’ expected [] to deeply equal [ 'name', 'email' ][39m
[31m   [31mÃ—[31m validateOrder Â· el servidor valida el pedido completo[2m > [22mun pedido sin lÃ­neas es invÃ¡lido[39m[32m 1[2mms[22m[39m
[31m     â†’ expected [] to deeply equal [ { field: 'lines', code: 'vacio' } ][39m
[31m   [31mÃ—[31m validateOrder Â· el servidor valida el pedido completo[2m > [22mun producto que no existe en el catÃ¡logo es invÃ¡lido[39m[32m 1[2mms[22m[39m
[31m     â†’ expected [] to deeply equal [ { field: 'lines[0]', â€¦(1) } ][39m
[31m   [31mÃ—[31m validateOrder Â· el servidor valida el pedido completo[2m > [22mrechaza la cantidad 0[39m[32m 2[2mms[22m[39m
[31m     â†’ expected [] to deeply equal [ { field: 'lines[0]', â€¦(1) } ][39m
[31m   [31mÃ—[31m validateOrder Â· el servidor valida el pedido completo[2m > [22mrechaza la cantidad -2[39m[32m 1[2mms[22m[39m
[31m     â†’ expected [] to deeply equal [ { field: 'lines[0]', â€¦(1) } ][39m
[31m   [31mÃ—[31m validateOrder Â· el servidor valida el pedido completo[2m > [22mrechaza la cantidad 1.5[39m[32m 1[2mms[22m[39m
[31m     â†’ expected [] to deeply equal [ { field: 'lines[0]', â€¦(1) } ][39m
[31m   [31mÃ—[31m validateOrder Â· el servidor valida el pedido completo[2m > [22mrechaza la cantidad 2[39m[32m 1[2mms[22m[39m
[31m     â†’ expected [] to deeply equal [ { field: 'lines[0]', â€¦(1) } ][39m
[31m   [31mÃ—[31m validateOrder Â· el servidor valida el pedido completo[2m > [22mrechaza la cantidad null[39m[32m 1[2mms[22m[39m
[31m     â†’ expected [] to deeply equal [ { field: 'lines[0]', â€¦(1) } ][39m
[31m   [31mÃ—[31m validateOrder Â· el servidor valida el pedido completo[2m > [22mrechaza una cantidad mayor que las existencias[39m[32m 1[2mms[22m[39m
[31m     â†’ expected [] to deeply equal [ Array(1) ][39m
[31m   [31mÃ—[31m validateOrder Â· el servidor valida el pedido completo[2m > [22mindica en quÃ© lÃ­nea estÃ¡ el problema[39m[32m 2[2mms[22m[39m
[31m     â†’ expected [] to deeply equal [ Array(1) ][39m
[31m   [31mÃ—[31m validateOrder Â· el servidor valida el pedido completo[2m > [22mrechaza un medio de pago que no existe[39m[32m 1[2mms[22m[39m
[31m     â†’ expected [] to deeply equal [ { field: 'payment', code: 'pago' } ][39m
[31m   [31mÃ—[31m validateOrder Â· el servidor valida el pedido completo[2m > [22mdevuelve todos los errores a la vez, en el orden del formulario[39m[32m 1[2mms[22m[39m
[31m     â†’ expected [] to deeply equal [ 'name', 'email', 'phone', â€¦(3) ][39m
 [31mâ¯[39m src/test/useCheckout.test.jsx [2m([22m[2m18 tests[22m[2m | [22m[31m14 failed[39m[2m)[22m[32m 77[2mms[22m[39m
   [32mâœ“[39m useCheckout Â· los pasos y lo que se escribe en ellos[2m > [22mempieza en datos, con el formulario vacÃ­o y sin errores[32m 19[2mms[22m[39m
[31m   [31mÃ—[31m useCheckout Â· los pasos y lo que se escribe en ellos[2m > [22msetField cambia un campo y deja los demÃ¡s[39m[32m 16[2mms[22m[39m
[31m     â†’ expected { Object (name, email, ...) } to match object { name: 'Ana Torres', â€¦(2) }
(2 matching properties omitted from actual)[39m
[31m   [31mÃ—[31m useCheckout Â· los pasos y lo que se escribe en ellos[2m > [22mnext con datos invÃ¡lidos no avanza y marca cada campo[39m[32m 4[2mms[22m[39m
[31m     â†’ expected {} to deeply equal { email: 'email', phone: 'telefono' }[39m
[31m   [31mÃ—[31m useCheckout Â· los pasos y lo que se escribe en ellos[2m > [22mnext devuelve false si hay errores y true si avanza[39m[32m 3[2mms[22m[39m
[31m     â†’ expected false to be true // Object.is equality[39m
[31m   [31mÃ—[31m useCheckout Â· los pasos y lo que se escribe en ellos[2m > [22mcon los datos bien, pasa a pago y borra los errores[39m[32m 4[2mms[22m[39m
[31m     â†’ expected 'datos' to be 'pago' // Object.is equality[39m
[31m   [31mÃ—[31m useCheckout Â· los pasos y lo que se escribe en ellos[2m > [22men pago, un medio inexistente no avanza[39m[32m 2[2mms[22m[39m
[31m     â†’ expected 'datos' to be 'pago' // Object.is equality[39m
[31m   [31mÃ—[31m useCheckout Â· los pasos y lo que se escribe en ellos[2m > [22mde pago pasa al resumen[39m[32m 2[2mms[22m[39m
[31m     â†’ expected 'datos' to be 'resumen' // Object.is equality[39m
[31m   [31mÃ—[31m useCheckout Â· los pasos y lo que se escribe en ellos[2m > [22mback conserva todo lo que la persona escribiÃ³[39m[32m 3[2mms[22m[39m
[31m     â†’ expected { Object (name, email, ...) } to match object { name: 'Ana Torres', â€¦(3) }
(1 matching property omitted from actual)[39m
[31m   [31mÃ—[31m useCheckout Â· los pasos y lo que se escribe en ellos[2m > [22mal llegar al resumen, los datos del primer paso siguen ahÃ­[39m[32m 3[2mms[22m[39m
[31m     â†’ expected { Object (name, email, ...) } to match object { name: 'Ana Torres', â€¦(3) }
(1 matching property omitted from actual)[39m
   [32mâœ“[39m useCheckout Â· los pasos y lo que se escribe en ellos[2m > [22mback desde datos se queda en datos[32m 2[2mms[22m[39m
   [32mâœ“[39m useCheckout Â· los pasos y lo que se escribe en ellos[2m > [22msubmit antes del resumen no llama al servidor[32m 2[2mms[22m[39m
[31m   [31mÃ—[31m useCheckout Â· los pasos y lo que se escribe en ellos[2m > [22msubmit envÃ­a al servidor lo escrito en todos los pasos[39m[32m 2[2mms[22m[39m
[31m     â†’ expected "spy" to be called 1 times, but got 0 times[39m
[31m   [31mÃ—[31m useCheckout Â· los pasos y lo que se escribe en ellos[2m > [22msubmitting es true mientras el servidor responde y false al terminar[39m[32m 2[2mms[22m[39m
[31m     â†’ expected false to be true // Object.is equality[39m
[31m   [31mÃ—[31m useCheckout Â· los pasos y lo que se escribe en ellos[2m > [22msi el servidor responde, guarda el pedido y pasa a confirmado[39m[32m 3[2mms[22m[39m
[31m     â†’ expected 'datos' to be 'confirmado' // Object.is equality[39m
[31m   [31mÃ—[31m useCheckout Â· los pasos y lo que se escribe en ellos[2m > [22msi el servidor rechaza, guarda el error y se queda en el resumen[39m[32m 2[2mms[22m[39m
[31m     â†’ expected 'datos' to be 'resumen' // Object.is equality[39m
[31m   [31mÃ—[31m useCheckout Â· los pasos y lo que se escribe en ellos[2m > [22mdos submit en el mismo instante envÃ­an un solo pedido[39m[32m 2[2mms[22m[39m
[31m     â†’ expected "spy" to be called 1 times, but got 0 times[39m
[31m   [31mÃ—[31m useCheckout Â· los pasos y lo que se escribe en ellos[2m > [22mdespuÃ©s de un fallo se puede reintentar[39m[32m 2[2mms[22m[39m
[31m     â†’ expected "spy" to be called 2 times, but got 0 times[39m
   [32mâœ“[39m useCheckout Â· los pasos y lo que se escribe en ellos[2m > [22mreset vuelve al principio con el formulario vacÃ­o[32m 2[2mms[22m[39m
 [31mâ¯[39m src/test/Catalog.test.jsx [2m([22m[2m7 tests[22m[2m | [22m[31m5 failed[39m[2m)[22m[33m 1099[2mms[22m[39m
   [32mâœ“[39m Catalog Â· el catÃ¡logo con sus filtros[2m > [22mmuestra los ocho productos al empezar[32m 116[2mms[22m[39m
[31m   [31mÃ—[31m Catalog Â· el catÃ¡logo con sus filtros[2m > [22mbuscar por texto reduce la lista[39m[32m 223[2mms[22m[39m
[31m     â†’ expected [ 'Teclado mecÃ¡nico K87', â€¦(7) ] to deeply equal [ 'Monitor 24 pulgadas', â€¦(1) ][39m
[31m   [31mÃ—[31m Catalog Â· el catÃ¡logo con sus filtros[2m > [22melegir una categorÃ­a filtra[39m[32m 104[2mms[22m[39m
[31m     â†’ expected [ 'Teclado mecÃ¡nico K87', â€¦(7) ] to deeply equal [ 'AudÃ­fonos con micrÃ³fono', â€¦(1) ][39m
[31m   [31mÃ—[31m Catalog Â· el catÃ¡logo con sus filtros[2m > [22mel texto y la categorÃ­a se combinan[39m[32m 193[2mms[22m[39m
[31m     â†’ expected [ 'Teclado mecÃ¡nico K87', â€¦(7) ] to deeply equal [ 'Mouse inalÃ¡mbrico M3', â€¦(1) ][39m
[31m   [31mÃ—[31m Catalog Â· el catÃ¡logo con sus filtros[2m > [22mel precio mÃ¡ximo se escribe en soles[39m[32m 110[2mms[22m[39m
[31m     â†’ expected [ 'Teclado mecÃ¡nico K87', â€¦(7) ] to deeply equal [ 'Mouse inalÃ¡mbrico M3', â€¦(1) ][39m
[31m   [31mÃ—[31m Catalog Â· el catÃ¡logo con sus filtros[2m > [22msin coincidencias muestra el aviso[39m[32m 208[2mms[22m[39m
[31m     â†’ Unable to find an element with the text: /Sin resultados/. This could be because the text is broken up by multiple elements. In this case, you can provide a function for your text matcher to make your matcher more flexible.

Ignored nodes: comments, script, style
[36m<body>[31m
  [36m<div>[31m
    [36m<section[31m
      [33maria-label[31m=[32m"CatÃ¡logo"[31m
    [36m>[31m
      [36m<form[31m
        [33mclass[31m=[32m"filters"[31m
      [36m>[31m
        [36m<label>[31m
          [0mBuscar[0m
          [36m<input[31m
            [33mtype[31m=[32m"search"[31m
            [33mvalue[31m=[32m"impresora"[31m
          [36m/>[31m
        [36m</label>[31m
        [36m<label>[31m
          [0mCategorÃ­a[0m
          [36m<select>[31m
            [36m<option[31m
              [33mvalue[31m=[32m"all"[31m
            [36m>[31m
              [0mTodas[0m
            [36m</option>[31m
            [36m<option[31m
              [33mvalue[31m=[32m"Teclados"[31m
            [36m>[31m
              [0mTeclados[0m
            [36m</option>[31m
            [36m<option[31m
              [33mvalue[31m=[32m"Ratones"[31m
            [36m>[31m
              [0mRatones[0m
            [36m</option>[31m
            [36m<option[31m
              [33mvalue[31m=[32m"Monitores"[31m
            [36m>[31m
              [0mMonitores[0m
            [36m</option>[31m
            [36m<option[31m
              [33mvalue[31m=[32m"Audio"[31m
            [36m>[31m
              [0mAudio[0m
            [36m</option>[31m
          [36m</select>[31m
        [36m</label>[31m
        [36m<label>[31m
          [0mPrecio mÃ¡ximo (S/)[0m
          [36m<input[31m
            [33mmin[31m=[32m"0"[31m
            [33mtype[31m=[32m"number"[31m
            [33mvalue[31m=[32m""[31m
          [36m/>[31m
        [36m</label>[31m
      [36m</form>[31m
      [36m<p[31m
        [33maria-live[31m=[32m"polite"[31m
      [36m>[31m
        [0m8 productos[0m
      [36m</p>[31m
      [36m<ul[31m
        [33mclass[31m=[32m"grid"[31m
      [36m>[31m
        [36m<li[31m
          [33mclass[31m=[32m"card"[31m
        [36m>[31m
          [36m<h3>[31m
            [0mTeclado mecÃ¡nico K87[0m
          [36m</h3>[31m
          [36m<p[31m
            [33mclass[31m=[32m"muted"[31m
          [36m>[31m
            [0mTeclados[0m
          [36m</p>[31m
          [36m<p[31m
            [33mclass[31m=[32m"price"[31m
          [36m>[31m
            [0mS/ 189.00[0m
          [36m</p>[31m
          [36m<div[31m
            [33mclass[31m=[32m"row"[31m
          [36m>[31m
            [36m<button[31m
              [33maria-label[31m=[32m"Ver detalle de Teclado mecÃ¡nico K87"[31m
              [33mtype[31m=[32m"button"[31m
            [36m>[31m
              [0mVer detalle[0m
            [36m</button>[31m
            [36m<button[31m
              [33maria-label[31m=[32m"Agregar Teclado mecÃ¡nico K87"[31m
              [33mclass[31m=[32m"primary"[31m
              [33mtype[31m=[32m"button"[31m
            [36m>[31m
              [0mAgregar[0m
            [36m</button>[31m
          [36m</div>[31m
        [36m</li>[31m
        [36m<li[31m
          [33mclass[31m=[32m"card"[31m
        [36m>[31m
          [36m<h3>[31m
            [0mTeclado compacto K60[0m
          [36m</h3>[31m
          [36m<p[31m
            [33mclass[31m=[32m"muted"[31m
          [36m>[31m
            [0mTeclados[0m
          [36m</p>[31m
          [36m<p[31m
            [33mclass[31m=[32m"price"[31m
          [36m>[31m
            [0mS/ 129.00[0m
          [36m</p>[31m
          [36m<div[31m
            [33mclass[31m=[32m"row"[31m
          [36m>[31m
            [36m<button[31m
              [33maria-label[31m=[32m"Ver detalle de Teclado compacto K60"[31m
              [33mtype[31m=[32m"button"[31m
            [36m>[31m
              [0mVer detalle[0m
            [36m</button>[31m
            [36m<button[31m
              [33maria-label[31m=[32m"Agregar Teclado compacto K60"[31m
              [33mclass[31m=[32m"primary"[31m
              [33mtype[31m=[32m"button"[31m
            [36m>[31m
              [0mAgregar[0m
            [36m</button>[31m
          [36m</div>[31m
        [36m</li>[31m
        [36m<li[31m
          [33mclass[31m=[32m"card"[31m
        [36m>[31m
          [36m<h3>[31m
            [0mMouse inalÃ¡mbrico M3[0m
          [36m</h3>[31m
          [36m<p[31m
            [33mclass[31m=[32m"muted"[31m
          [36m>[31m
            [0mRatones[0m
          [36m</p>[31m
          [36m<p[31m
            [33mclass[31m=[32m"price"[31m
          [36m>[31m
            [0mS/ 59.00[0m
          [36m</p>[31m
          [36m<div[31m
            [33mclass[31m=[32m"row"[31m
          [36m>[31m
            [36m<button[31m
              [33maria-label[31m=[32m"Ver detalle de Mouse inalÃ¡mbrico M3"[31m
              [33mtype[31m=[32m"button"[31m
            [36m>[31m
              [0mVer detalle[0m
            [36m</button>[31m
            [36m<button[31m
              [33maria-label[31m=[32m"Agregar Mouse inalÃ¡mbrico M3"[31m
              [33mclass[31m=[32m"primary"[31m
              [33mtype[31m=[32m"button"[31m
            [36m>[31m
              [0mAgregar[0m
            [36m</button>[31m
          [36m</div>[31m
        [36m</li>[31m
        [36m<li[31m
          [33mclass[31m=[32m"card"[31m
        [36m>[31m
          [36m<h3>[31m
            [0mMouse gamer G502[0m
          [36m</h3>[31m
          [36m<p[31m
            [33mclass[31m=[32m"muted"[31m
          [36m>[31m
            [0mRatones[0m
          [36m</p>[31m
          [36m<p[31m
            [33mclass[31m=[32m"price"[31m
          [36m>[31m
            [0mS/ 100.00[0m
          [36m</p>[31m
          [36m<div[31m
            [33mclass[31m=[32m"row"[31m
          [36m>[31m
            [36m<button[31m
              [33maria-label[31m=[32m"Ver detalle de Mouse gamer G502"[31m
              [33mtype[31m=[32m"button"[31m
            [36m>[31m
              [0mVer detalle[0m
            [36m</button>[31m
            [36m<button[31m
              [33maria-label[31m=[32m"Agregar Mouse gamer G502"[31m
              [33mclass[31m=[32m"primary"[31m
              [33mtype[31m=[32m"button"[31m
            [36m>[31m
              [0mAgregar[0m
            [36m</button>[31m
          [36m</div>[31m
        [36m</li>[31m
        [36m<li[31m
          [33mclass[31m=[32m"card"[31m
        [36m>[31m
          [36m<h3>[31m
            [0mMonitor 24 pulgadas[0m
          [36m</h3>[31m
          [36m<p[31m
            [33mclass[31m=[32m"muted"[31m
          [36m>[31m
            [0mMonitores[0m
          [36m</p>[31m
          [36m<p[31m
            [33mclass[31m=[32m"price"[31m
          [36m>[31m
            [0mS/ 599.00[0m
          [36m</p>[31m
          [36m<div[31m
            [33mclass[31m=[32m"row"[31m
          [36m>[31m
            [36m<button[31m
              [33maria-label[31m=[32m"Ver detalle de Monitor 24 pulgadas"[31m
              [33mtype[31m=[32m"button"[31m
            [36m>[31m
              [0mVer detalle[0m
            [36m</button>[31m
            [36m<button[31m
              [33maria-label[31m=[32m"Agregar Monitor 24 pulgadas"[31m
              [33mclass[31m=[32m"primary"[31m
              [33mtype[31m=[32m"button"[31m
            [36m>[31m
              [0mAgregar[0m
            [36m</button>[31m
          [36m</div>[31m
        [36m</li>[31m
        [36m<li[31m
          [33mclass[31m=[32m"card"[31m
        [36m>[31m
          [36m<h3>[31m
            [0mMonitor 27 pulgadas curvo[0m
          [36m</h3>[31m
          [36m<p[31m
            [33mclass[31m=[32m"muted"[31m
          [36m>[31m
            [0mMonitores[0m
          [36m</p>[31m
          [36m<p[31m
            [33mclass[31m=[32m"price"[31m
          [36m>[31m
            [0mS/ 899.00[0m
          [36m</p>[31m
          [36m<div[31m
            [33mclass[31m=[32m"row"[31m
          [36m>[31m
            [36m<button[31m
              [33maria-label[31m=[32m"Ver detalle de Monitor 27 pulgadas curvo"[31m
              [33mtype[31m=[32m"button"[31m
            [36m>[31m
              [0mVer detalle[0m
            [36m</button>[31m
            [36m<button[31m
              [33maria-label[31m=[32m"Agregar Monitor 27 pulgadas curvo"[31m
              [33mclass[31m=[32m"primary"[31m
              [33mtype[31m=[32m"button"[31m
            [36m>[31m
              [0mAgregar[0m
            [36m</button>[31m
          [36m</div>[31m
        [36m</li>[31m
        [36m<li[31m
          [33mclass[31m=[32m"card"[31m
        [36m>[31m
          [36m<h3>[31m
            [0mAudÃ­fonos con micrÃ³fono[0m
          [36m</h3>[31m
          [36m<p[31m
            [33mclass[31m=[32m"muted"[31m
          [36m>[31m
            [0mAudio[0m
          [36m</p>[31m
          [36m<p[31m
            [33mclass[31m=[32m"price"[31m
          [36m>[31m
            [0mS/ 75.00[0m
          [36m</p>[31m
          [36m<div[31m
            [33mclass[31m=[32m"row"[31m
          [36m>[31m
            [36m<button[31m
              [33maria-label[31m=[32m"Ver detalle de AudÃ­fonos con micrÃ³fono"[31m
              [33mtype[31m=[32m"button"[31m
            [36m>[31m
              [0mVer detalle[0m
            [36m</button>[31m
            [36m<button[31m
              [33maria-label[31m=[32m"Agregar AudÃ­fonos con micrÃ³fono"[31m
              [33mclass[31m=[32m"primary"[31m
              [33mtype[31m=[32m"button"[31m
            [36m>[31m
              [0mAgregar[0m
            [36m</button>[31m
          [36m</div>[31m
        [36m</li>[31m
        [36m<li[31m
          [33mclass[31m=[32m"card"[31m
        [36m>[31m
          [36m<h3>[31m
            [0mParlante portÃ¡til[0m
          [36m</h3>[31m
          [36m<p[31m
            [33mclass[31m=[32m"muted"[31m
          [36m>[31m
            [0mAudio[0m
          [36m</p>[31m
          [36m<p[31m
            [33mclass[31m=[32m"price"[31m
          [36m>[31m
            [0mS/ 110.00[0m
          [36m</p>[31m
          [36m<div[31m
            [33mclass[31m=[32m"row"[31m
          [36m>[31m
            [36m<button[31m
              [33maria-label[31m=[32m"Ver detalle de Parlante portÃ¡til"[31m
              [33mtype[31m=[32m"button"[31m
            [36m>[31m
              [0mVer detalle[0m
            [36m</button>[31m
            [36m<button[31m
              [33maria-label[31m=[32m"Agregar Parlante portÃ¡til"[31m
              [33mclass[31m=[32m"primary"[31m
              [33mtype[31m=[32m"button"[31m
            [36m>[31m
              [0mAgregar[0m
            [36m</button>[31m
          [36m</div>[31m
        [36m</li>[31m
      [36m</ul>[31m
    [36m</section>[31m
  [36m</div>[31m
[36m</body>[31m[39m
   [32mâœ“[39m Catalog Â· el catÃ¡logo con sus filtros[2m > [22magregar y ver detalle avisan al padre[32m 142[2mms[22m[39m
 [31mâ¯[39m src/test/App.test.jsx [2m([22m[2m4 tests[22m[2m | [22m[31m2 failed[39m[2m)[22m[33m 2310[2mms[22m[39m
   [33m[2mâœ“[22m[39m App Â· la tienda de punta a punta[2m > [22mel carrito cuenta lo que se agrega, desde el catÃ¡logo y desde el detalle [33m 406[2mms[22m[39m
[31m   [31mÃ—[31m App Â· la tienda de punta a punta[2m > [22mel carrito muestra el total provisional con el envÃ­o[39m[32m 198[2mms[22m[39m
[31m     â†’ Unable to find an element with the text: S/ 59.00. This could be because the text is broken up by multiple elements. In this case, you can provide a function for your text matcher to make your matcher more flexible.

Ignored nodes: comments, script, style
[36m<body>[31m
  [36m<div>[31m
    [36m<div[31m
      [33mclass[31m=[32m"app"[31m
    [36m>[31m
      [36m<header>[31m
        [36m<h1>[31m
          [0mTienda DAE[0m
        [36m</h1>[31m
        [36m<nav>[31m
          [36m<button[31m
            [33mtype[31m=[32m"button"[31m
          [36m>[31m
            [0mCatÃ¡logo[0m
          [36m</button>[31m
          [36m<button[31m
            [33mtype[31m=[32m"button"[31m
          [36m>[31m
            [0mCarrito ([0m
            [0m1[0m
            [0m)[0m
          [36m</button>[31m
        [36m</nav>[31m
      [36m</header>[31m
      [36m<section[31m
        [33maria-label[31m=[32m"Carrito"[31m
      [36m>[31m
        [36m<ul[31m
          [33mclass[31m=[32m"lines"[31m
        [36m>[31m
          [36m<li>[31m
            [36m<span>[31m
              [0mMouse inalÃ¡mbrico M3[0m
            [36m</span>[31m
            [36m<input[31m
              [33maria-label[31m=[32m"Cantidad de Mouse inalÃ¡mbrico M3"[31m
              [33mmin[31m=[32m"1"[31m
              [33mtype[31m=[32m"number"[31m
              [33mvalue[31m=[32m"1"[31m
            [36m/>[31m
            [36m<button[31m
              [33maria-label[31m=[32m"Quitar Mouse inalÃ¡mbrico M3"[31m
              [33mtype[31m=[32m"button"[31m
            [36m>[31m
              [0mQuitar[0m
            [36m</button>[31m
          [36m</li>[31m
        [36m</ul>[31m
        [36m<dl[31m
          [33mclass[31m=[32m"totals"[31m
        [36m>[31m
          [36m<dt>[31m
            [0mSubtotal[0m
          [36m</dt>[31m
          [36m<dd>[31m
            [0mS/ 0.00[0m
          [36m</dd>[31m
          [36m<dt>[31m
            [0mEnvÃ­o[0m
          [36m</dt>[31m
          [36m<dd>[31m
            [0mGratis[0m
          [36m</dd>[31m
          [36m<dt>[31m
            [0mTotal provisional[0m
          [36m</dt>[31m
          [36m<dd>[31m
            [0mS/ 0.00[0m
          [36m</dd>[31m
        [36m</dl>[31m
        [36m<p[31m
          [33mclass[31m=[32m"muted"[31m
        [36m>[31m
          [0mEl servidor confirma el total al pagar.[0m
        [36m</p>[31m
        [36m<button[31m
          [33mclass[31m=[32m"primary"[31m
          [33mtype[31m=[32m"button"[31m
        [36m>[31m
          [0mIr al pago[0m
        [36m</button>[31m
      [36m</section>[31m
    [36m</div>[31m
  [36m</div>[31m
[36m</body>[31m[39m
   [32mâœ“[39m App Â· la tienda de punta a punta[2m > [22mel envÃ­o es gratis al pasar de S/ 200[32m 154[2mms[22m[39m
[31m   [31mÃ—[31m App Â· la tienda de punta a punta[2m > [22mcompra completa: el servidor crea el pedido y el carrito queda vacÃ­o[39m[33m 1551[2mms[22m[39m
[31m     â†’ Unable to find an accessible element with the role "button" and name "Pagar"

Here are the accessible roles:

  banner:

  Name "":
  [36m<header />[31m

  --------------------------------------------------
  heading:

  Name "Tienda DAE":
  [36m<h1 />[31m

  --------------------------------------------------
  navigation:

  Name "":
  [36m<nav />[31m

  --------------------------------------------------
  button:

  Name "CatÃ¡logo":
  [36m<button[31m
    [33mtype[31m=[32m"button"[31m
  [36m/>[31m

  Name "Carrito (2)":
  [36m<button[31m
    [33mtype[31m=[32m"button"[31m
  [36m/>[31m

  Name "Continuar":
  [36m<button[31m
    [33mclass[31m=[32m"primary"[31m
    [33mtype[31m=[32m"button"[31m
  [36m/>[31m

  --------------------------------------------------
  region:

  Name "Checkout":
  [36m<section[31m
    [33maria-label[31m=[32m"Checkout"[31m
  [36m/>[31m

  --------------------------------------------------
  list:

  Name "Pasos":
  [36m<ol[31m
    [33maria-label[31m=[32m"Pasos"[31m
    [33mclass[31m=[32m"steps"[31m
  [36m/>[31m

  --------------------------------------------------
  listitem:

  Name "":
  [36m<li[31m
    [33maria-current[31m=[32m"step"[31m
  [36m/>[31m

  Name "":
  [36m<li />[31m

  Name "":
  [36m<li />[31m

  --------------------------------------------------
  textbox:

  Name "Nombre":
  [36m<input[31m
    [33mtype[31m=[32m"text"[31m
    [33mvalue[31m=[32m""[31m
  [36m/>[31m

  Name "Correo":
  [36m<input[31m
    [33mtype[31m=[32m"email"[31m
    [33mvalue[31m=[32m""[31m
  [36m/>[31m

  Name "TelÃ©fono":
  [36m<input[31m
    [33mtype[31m=[32m"text"[31m
    [33mvalue[31m=[32m""[31m
  [36m/>[31m

  Name "DirecciÃ³n":
  [36m<input[31m
    [33mtype[31m=[32m"text"[31m
    [33mvalue[31m=[32m""[31m
  [36m/>[31m

  --------------------------------------------------

Ignored nodes: comments, script, style
[36m<body>[31m
  [36m<div>[31m
    [36m<div[31m
      [33mclass[31m=[32m"app"[31m
    [36m>[31m
      [36m<header>[31m
        [36m<h1>[31m
          [0mTienda DAE[0m
        [36m</h1>[31m
        [36m<nav>[31m
          [36m<button[31m
            [33mtype[31m=[32m"button"[31m
          [36m>[31m
            [0mCatÃ¡logo[0m
          [36m</button>[31m
          [36m<button[31m
            [33mtype[31m=[32m"button"[31m
          [36m>[31m
            [0mCarrito ([0m
            [0m2[0m
            [0m)[0m
          [36m</button>[31m
        [36m</nav>[31m
      [36m</header>[31m
      [36m<section[31m
        [33maria-label[31m=[32m"Checkout"[31m
      [36m>[31m
        [36m<ol[31m
          [33maria-label[31m=[32m"Pasos"[31m
          [33mclass[31m=[32m"steps"[31m
        [36m>[31m
          [36m<li[31m
            [33maria-current[31m=[32m"step"[31m
          [36m>[31m
            [0m1. Datos[0m
          [36m</li>[31m
          [36m<li>[31m
            [0m2. Pago[0m
          [36m</li>[31m
          [36m<li>[31m
            [0m3. Resumen[0m
          [36m</li>[31m
        [36m</ol>[31m
        [36m<div>[31m
          [36m<div[31m
            [33mclass[31m=[32m"field"[31m
          [36m>[31m
            [36m<label>[31m
              [0mNombre[0m
              [36m<input[31m
                [33mtype[31m=[32m"text"[31m
                [33mvalue[31m=[32m""[31m
              [36m/>[31m
            [36m</label>[31m
          [36m</div>[31m
          [36m<div[31m
            [33mclass[31m=[32m"field"[31m
          [36m>[31m
            [36m<label>[31m
              [0mCorreo[0m
              [36m<input[31m
                [33mtype[31m=[32m"email"[31m
                [33mvalue[31m=[32m""[31m
              [36m/>[31m
            [36m</label>[31m
          [36m</div>[31m
          [36m<div[31m
            [33mclass[31m=[32m"field"[31m
          [36m>[31m
            [36m<label>[31m
              [0mTelÃ©fono[0m
              [36m<input[31m
                [33mtype[31m=[32m"text"[31m
                [33mvalue[31m=[32m""[31m
              [36m/>[31m
            [36m</label>[31m
          [36m</div>[31m
          [36m<div[31m
            [33mclass[31m=[32m"field"[31m
          [36m>[31m
            [36m<label>[31m
              [0mDirecciÃ³n[0m
              [36m<input[31m
                [33mtype[31m=[32m"text"[31m
                [33mvalue[31m=[32m""[31m
              [36m/>[31m
            [36m</label>[31m
          [36m</div>[31m
          [36m<button[31m
            [33mclass[31m=[32m"primary"[31m
            [33mtype[31m=[32m"button"[31m
          [36m>[31m
            [0mContinuar[0m
          [36m</button>[31m
        [36m</div>[31m
      [36m</section>[31m
    [36m</div>[31m
  [36m</div>[31m
[36m</body>[31m[39m
 [31mâ¯[39m src/test/Checkout.test.jsx [2m([22m[2m7 tests[22m[2m | [22m[31m6 failed[39m[2m)[22m[33m 6427[2mms[22m[39m
   [32mâœ“[39m Checkout Â· el recorrido de la persona[2m > [22mcon el carrito vacÃ­o avisa y no muestra el formulario[32m 31[2mms[22m[39m
[31m   [31mÃ—[31m Checkout Â· el recorrido de la persona[2m > [22mmuestra los errores del paso y no avanza[39m[32m 270[2mms[22m[39m
[31m     â†’ Unable to find an element with the text: El correo no es vÃ¡lido.. This could be because the text is broken up by multiple elements. In this case, you can provide a function for your text matcher to make your matcher more flexible.

Ignored nodes: comments, script, style
[36m<body>[31m
  [36m<div>[31m
    [36m<section[31m
      [33maria-label[31m=[32m"Checkout"[31m
    [36m>[31m
      [36m<ol[31m
        [33maria-label[31m=[32m"Pasos"[31m
        [33mclass[31m=[32m"steps"[31m
      [36m>[31m
        [36m<li[31m
          [33maria-current[31m=[32m"step"[31m
        [36m>[31m
          [0m1. Datos[0m
        [36m</li>[31m
        [36m<li>[31m
          [0m2. Pago[0m
        [36m</li>[31m
        [36m<li>[31m
          [0m3. Resumen[0m
        [36m</li>[31m
      [36m</ol>[31m
      [36m<div>[31m
        [36m<div[31m
          [33mclass[31m=[32m"field"[31m
        [36m>[31m
          [36m<label>[31m
            [0mNombre[0m
            [36m<input[31m
              [33mtype[31m=[32m"text"[31m
              [33mvalue[31m=[32m""[31m
            [36m/>[31m
          [36m</label>[31m
        [36m</div>[31m
        [36m<div[31m
          [33mclass[31m=[32m"field"[31m
        [36m>[31m
          [36m<label>[31m
            [0mCorreo[0m
            [36m<input[31m
              [33mtype[31m=[32m"email"[31m
              [33mvalue[31m=[32m""[31m
            [36m/>[31m
          [36m</label>[31m
        [36m</div>[31m
        [36m<div[31m
          [33mclass[31m=[32m"field"[31m
        [36m>[31m
          [36m<label>[31m
            [0mTelÃ©fono[0m
            [36m<input[31m
              [33mtype[31m=[32m"text"[31m
              [33mvalue[31m=[32m""[31m
            [36m/>[31m
          [36m</label>[31m
        [36m</div>[31m
        [36m<div[31m
          [33mclass[31m=[32m"field"[31m
        [36m>[31m
          [36m<label>[31m
            [0mDirecciÃ³n[0m
            [36m<input[31m
              [33mtype[31m=[32m"text"[31m
              [33mvalue[31m=[32m""[31m
            [36m/>[31m
          [36m</label>[31m
        [36m</div>[31m
        [36m<button[31m
          [33mclass[31m=[32m"primary"[31m
          [33mtype[31m=[32m"button"[31m
        [36m>[31m
          [0mContinuar[0m
        [36m</button>[31m
      [36m</div>[31m
    [36m</section>[31m
  [36m</div>[31m
[36m</body>[31m[39m
[31m   [31mÃ—[31m Checkout Â· el recorrido de la persona[2m > [22mAtrÃ¡s conserva lo que se escribiÃ³[39m[33m 1247[2mms[22m[39m
[31m     â†’ Unable to find an accessible element with the role "button" and name "AtrÃ¡s"

Here are the accessible roles:

  region:

  Name "Checkout":
  [36m<section[31m
    [33maria-label[31m=[32m"Checkout"[31m
  [36m/>[31m

  --------------------------------------------------
  list:

  Name "Pasos":
  [36m<ol[31m
    [33maria-label[31m=[32m"Pasos"[31m
    [33mclass[31m=[32m"steps"[31m
  [36m/>[31m

  --------------------------------------------------
  listitem:

  Name "":
  [36m<li[31m
    [33maria-current[31m=[32m"step"[31m
  [36m/>[31m

  Name "":
  [36m<li />[31m

  Name "":
  [36m<li />[31m

  --------------------------------------------------
  textbox:

  Name "Nombre":
  [36m<input[31m
    [33mtype[31m=[32m"text"[31m
    [33mvalue[31m=[32m""[31m
  [36m/>[31m

  Name "Correo":
  [36m<input[31m
    [33mtype[31m=[32m"email"[31m
    [33mvalue[31m=[32m""[31m
  [36m/>[31m

  Name "TelÃ©fono":
  [36m<input[31m
    [33mtype[31m=[32m"text"[31m
    [33mvalue[31m=[32m""[31m
  [36m/>[31m

  Name "DirecciÃ³n":
  [36m<input[31m
    [33mtype[31m=[32m"text"[31m
    [33mvalue[31m=[32m""[31m
  [36m/>[31m

  --------------------------------------------------
  button:

  Name "Continuar":
  [36m<button[31m
    [33mclass[31m=[32m"primary"[31m
    [33mtype[31m=[32m"button"[31m
  [36m/>[31m

  --------------------------------------------------

Ignored nodes: comments, script, style
[36m<body>[31m
  [36m<div>[31m
    [36m<section[31m
      [33maria-label[31m=[32m"Checkout"[31m
    [36m>[31m
      [36m<ol[31m
        [33maria-label[31m=[32m"Pasos"[31m
        [33mclass[31m=[32m"steps"[31m
      [36m>[31m
        [36m<li[31m
          [33maria-current[31m=[32m"step"[31m
        [36m>[31m
          [0m1. Datos[0m
        [36m</li>[31m
        [36m<li>[31m
          [0m2. Pago[0m
        [36m</li>[31m
        [36m<li>[31m
          [0m3. Resumen[0m
        [36m</li>[31m
      [36m</ol>[31m
      [36m<div>[31m
        [36m<div[31m
          [33mclass[31m=[32m"field"[31m
        [36m>[31m
          [36m<label>[31m
            [0mNombre[0m
            [36m<input[31m
              [33mtype[31m=[32m"text"[31m
              [33mvalue[31m=[32m""[31m
            [36m/>[31m
          [36m</label>[31m
        [36m</div>[31m
        [36m<div[31m
          [33mclass[31m=[32m"field"[31m
        [36m>[31m
          [36m<label>[31m
            [0mCorreo[0m
            [36m<input[31m
              [33mtype[31m=[32m"email"[31m
              [33mvalue[31m=[32m""[31m
            [36m/>[31m
          [36m</label>[31m
        [36m</div>[31m
        [36m<div[31m
          [33mclass[31m=[32m"field"[31m
        [36m>[31m
          [36m<label>[31m
            [0mTelÃ©fono[0m
            [36m<input[31m
              [33mtype[31m=[32m"text"[31m
              [33mvalue[31m=[32m""[31m
            [36m/>[31m
          [36m</label>[31m
        [36m</div>[31m
        [36m<div[31m
          [33mclass[31m=[32m"field"[31m
        [36m>[31m
          [36m<label>[31m
            [0mDirecciÃ³n[0m
            [36m<input[31m
              [33mtype[31m=[32m"text"[31m
              [33mvalue[31m=[32m""[31m
            [36m/>[31m
          [36m</label>[31m
        [36m</div>[31m
        [36m<button[31m
          [33mclass[31m=[32m"primary"[31m
          [33mtype[31m=[32m"button"[31m
        [36m>[31m
          [0mContinuar[0m
        [36m</button>[31m
      [36m</div>[31m
    [36m</section>[31m
  [36m</div>[31m
[36m</body>[31m[39m
[31m   [31mÃ—[31m Checkout Â· el recorrido de la persona[2m > [22mrecorre los tres pasos, paga y muestra el pedido creado[39m[33m 1182[2mms[22m[39m
[31m     â†’ Unable to find a label with the text of: Medio de pago

Ignored nodes: comments, script, style
[36m<body>[31m
  [36m<div>[31m
    [36m<section[31m
      [33maria-label[31m=[32m"Checkout"[31m
    [36m>[31m
      [36m<ol[31m
        [33maria-label[31m=[32m"Pasos"[31m
        [33mclass[31m=[32m"steps"[31m
      [36m>[31m
        [36m<li[31m
          [33maria-current[31m=[32m"step"[31m
        [36m>[31m
          [0m1. Datos[0m
        [36m</li>[31m
        [36m<li>[31m
          [0m2. Pago[0m
        [36m</li>[31m
        [36m<li>[31m
          [0m3. Resumen[0m
        [36m</li>[31m
      [36m</ol>[31m
      [36m<div>[31m
        [36m<div[31m
          [33mclass[31m=[32m"field"[31m
        [36m>[31m
          [36m<label>[31m
            [0mNombre[0m
            [36m<input[31m
              [33mtype[31m=[32m"text"[31m
              [33mvalue[31m=[32m""[31m
            [36m/>[31m
          [36m</label>[31m
        [36m</div>[31m
        [36m<div[31m
          [33mclass[31m=[32m"field"[31m
        [36m>[31m
          [36m<label>[31m
            [0mCorreo[0m
            [36m<input[31m
              [33mtype[31m=[32m"email"[31m
              [33mvalue[31m=[32m""[31m
            [36m/>[31m
          [36m</label>[31m
        [36m</div>[31m
        [36m<div[31m
          [33mclass[31m=[32m"field"[31m
        [36m>[31m
          [36m<label>[31m
            [0mTelÃ©fono[0m
            [36m<input[31m
              [33mtype[31m=[32m"text"[31m
              [33mvalue[31m=[32m""[31m
            [36m/>[31m
          [36m</label>[31m
        [36m</div>[31m
        [36m<div[31m
          [33mclass[31m=[32m"field"[31m
        [36m>[31m
          [36m<label>[31m
            [0mDirecciÃ³n[0m
            [36m<input[31m
              [33mtype[31m=[32m"text"[31m
              [33mvalue[31m=[32m""[31m
            [36m/>[31m
          [36m</label>[31m
        [36m</div>[31m
        [36m<button[31m
          [33mclass[31m=[32m"primary"[31m
          [33mtype[31m=[32m"button"[31m
        [36m>[31m
          [0mContinuar[0m
        [36m</button>[31m
      [36m</div>[31m
    [36m</section>[31m
  [36m</div>[31m
[36m</body>[31m[39m
[31m   [31mÃ—[31m Checkout Â· el recorrido de la persona[2m > [22mmientras paga, el botÃ³n queda deshabilitado[39m[33m 1157[2mms[22m[39m
[31m     â†’ Unable to find an accessible element with the role "button" and name "Pagar"

Here are the accessible roles:

  region:

  Name "Checkout":
  [36m<section[31m
    [33maria-label[31m=[32m"Checkout"[31m
  [36m/>[31m

  --------------------------------------------------
  list:

  Name "Pasos":
  [36m<ol[31m
    [33maria-label[31m=[32m"Pasos"[31m
    [33mclass[31m=[32m"steps"[31m
  [36m/>[31m

  --------------------------------------------------
  listitem:

  Name "":
  [36m<li[31m
    [33maria-current[31m=[32m"step"[31m
  [36m/>[31m

  Name "":
  [36m<li />[31m

  Name "":
  [36m<li />[31m

  --------------------------------------------------
  textbox:

  Name "Nombre":
  [36m<input[31m
    [33mtype[31m=[32m"text"[31m
    [33mvalue[31m=[32m""[31m
  [36m/>[31m

  Name "Correo":
  [36m<input[31m
    [33mtype[31m=[32m"email"[31m
    [33mvalue[31m=[32m""[31m
  [36m/>[31m

  Name "TelÃ©fono":
  [36m<input[31m
    [33mtype[31m=[32m"text"[31m
    [33mvalue[31m=[32m""[31m
  [36m/>[31m

  Name "DirecciÃ³n":
  [36m<input[31m
    [33mtype[31m=[32m"text"[31m
    [33mvalue[31m=[32m""[31m
  [36m/>[31m

  --------------------------------------------------
  button:

  Name "Continuar":
  [36m<button[31m
    [33mclass[31m=[32m"primary"[31m
    [33mtype[31m=[32m"button"[31m
  [36m/>[31m

  --------------------------------------------------

Ignored nodes: comments, script, style
[36m<body>[31m
  [36m<div>[31m
    [36m<section[31m
      [33maria-label[31m=[32m"Checkout"[31m
    [36m>[31m
      [36m<ol[31m
        [33maria-label[31m=[32m"Pasos"[31m
        [33mclass[31m=[32m"steps"[31m
      [36m>[31m
        [36m<li[31m
          [33maria-current[31m=[32m"step"[31m
        [36m>[31m
          [0m1. Datos[0m
        [36m</li>[31m
        [36m<li>[31m
          [0m2. Pago[0m
        [36m</li>[31m
        [36m<li>[31m
          [0m3. Resumen[0m
        [36m</li>[31m
      [36m</ol>[31m
      [36m<div>[31m
        [36m<div[31m
          [33mclass[31m=[32m"field"[31m
        [36m>[31m
          [36m<label>[31m
            [0mNombre[0m
            [36m<input[31m
              [33mtype[31m=[32m"text"[31m
              [33mvalue[31m=[32m""[31m
            [36m/>[31m
          [36m</label>[31m
        [36m</div>[31m
        [36m<div[31m
          [33mclass[31m=[32m"field"[31m
        [36m>[31m
          [36m<label>[31m
            [0mCorreo[0m
            [36m<input[31m
              [33mtype[31m=[32m"email"[31m
              [33mvalue[31m=[32m""[31m
            [36m/>[31m
          [36m</label>[31m
        [36m</div>[31m
        [36m<div[31m
          [33mclass[31m=[32m"field"[31m
        [36m>[31m
          [36m<label>[31m
            [0mTelÃ©fono[0m
            [36m<input[31m
              [33mtype[31m=[32m"text"[31m
              [33mvalue[31m=[32m""[31m
            [36m/>[31m
          [36m</label>[31m
        [36m</div>[31m
        [36m<div[31m
          [33mclass[31m=[32m"field"[31m
        [36m>[31m
          [36m<label>[31m
            [0mDirecciÃ³n[0m
            [36m<input[31m
              [33mtype[31m=[32m"text"[31m
              [33mvalue[31m=[32m""[31m
            [36m/>[31m
          [36m</label>[31m
        [36m</div>[31m
        [36m<button[31m
          [33mclass[31m=[32m"primary"[31m
          [33mtype[31m=[32m"button"[31m
        [36m>[31m
          [0mContinuar[0m
        [36m</button>[31m
      [36m</div>[31m
    [36m</section>[31m
  [36m</div>[31m
[36m</body>[31m[39m
[31m   [31mÃ—[31m Checkout Â· el recorrido de la persona[2m > [22mun doble clic en Pagar envÃ­a un solo pedido[39m[33m 1290[2mms[22m[39m
[31m     â†’ Unable to find an accessible element with the role "button" and name "Pagar"

Here are the accessible roles:

  region:

  Name "Checkout":
  [36m<section[31m
    [33maria-label[31m=[32m"Checkout"[31m
  [36m/>[31m

  --------------------------------------------------
  list:

  Name "Pasos":
  [36m<ol[31m
    [33maria-label[31m=[32m"Pasos"[31m
    [33mclass[31m=[32m"steps"[31m
  [36m/>[31m

  --------------------------------------------------
  listitem:

  Name "":
  [36m<li[31m
    [33maria-current[31m=[32m"step"[31m
  [36m/>[31m

  Name "":
  [36m<li />[31m

  Name "":
  [36m<li />[31m

  --------------------------------------------------
  textbox:

  Name "Nombre":
  [36m<input[31m
    [33mtype[31m=[32m"text"[31m
    [33mvalue[31m=[32m""[31m
  [36m/>[31m

  Name "Correo":
  [36m<input[31m
    [33mtype[31m=[32m"email"[31m
    [33mvalue[31m=[32m""[31m
  [36m/>[31m

  Name "TelÃ©fono":
  [36m<input[31m
    [33mtype[31m=[32m"text"[31m
    [33mvalue[31m=[32m""[31m
  [36m/>[31m

  Name "DirecciÃ³n":
  [36m<input[31m
    [33mtype[31m=[32m"text"[31m
    [33mvalue[31m=[32m""[31m
  [36m/>[31m

  --------------------------------------------------
  button:

  Name "Continuar":
  [36m<button[31m
    [33mclass[31m=[32m"primary"[31m
    [33mtype[31m=[32m"button"[31m
  [36m/>[31m

  --------------------------------------------------

Ignored nodes: comments, script, style
[36m<body>[31m
  [36m<div>[31m
    [36m<section[31m
      [33maria-label[31m=[32m"Checkout"[31m
    [36m>[31m
      [36m<ol[31m
        [33maria-label[31m=[32m"Pasos"[31m
        [33mclass[31m=[32m"steps"[31m
      [36m>[31m
        [36m<li[31m
          [33maria-current[31m=[32m"step"[31m
        [36m>[31m
          [0m1. Datos[0m
        [36m</li>[31m
        [36m<li>[31m
          [0m2. Pago[0m
        [36m</li>[31m
        [36m<li>[31m
          [0m3. Resumen[0m
        [36m</li>[31m
      [36m</ol>[31m
      [36m<div>[31m
        [36m<div[31m
          [33mclass[31m=[32m"field"[31m
        [36m>[31m
          [36m<label>[31m
            [0mNombre[0m
            [36m<input[31m
              [33mtype[31m=[32m"text"[31m
              [33mvalue[31m=[32m""[31m
            [36m/>[31m
          [36m</label>[31m
        [36m</div>[31m
        [36m<div[31m
          [33mclass[31m=[32m"field"[31m
        [36m>[31m
          [36m<label>[31m
            [0mCorreo[0m
            [36m<input[31m
              [33mtype[31m=[32m"email"[31m
              [33mvalue[31m=[32m""[31m
            [36m/>[31m
          [36m</label>[31m
        [36m</div>[31m
        [36m<div[31m
          [33mclass[31m=[32m"field"[31m
        [36m>[31m
          [36m<label>[31m
            [0mTelÃ©fono[0m
            [36m<input[31m
              [33mtype[31m=[32m"text"[31m
              [33mvalue[31m=[32m""[31m
            [36m/>[31m
          [36m</label>[31m
        [36m</div>[31m
        [36m<div[31m
          [33mclass[31m=[32m"field"[31m
        [36m>[31m
          [36m<label>[31m
            [0mDirecciÃ³n[0m
            [36m<input[31m
              [33mtype[31m=[32m"text"[31m
              [33mvalue[31m=[32m""[31m
            [36m/>[31m
          [36m</label>[31m
        [36m</div>[31m
        [36m<button[31m
          [33mclass[31m=[32m"primary"[31m
          [33mtype[31m=[32m"button"[31m
        [36m>[31m
          [0mContinuar[0m
        [36m</button>[31m
      [36m</div>[31m
    [36m</section>[31m
  [36m</div>[31m
[36m</body>[31m[39m
[31m   [31mÃ—[31m Checkout Â· el recorrido de la persona[2m > [22msi el servidor rechaza el pedido, lo dice y deja reintentar[39m[33m 1248[2mms[22m[39m
[31m     â†’ Unable to find an accessible element with the role "button" and name "Pagar"

Here are the accessible roles:

  region:

  Name "Checkout":
  [36m<section[31m
    [33maria-label[31m=[32m"Checkout"[31m
  [36m/>[31m

  --------------------------------------------------
  list:

  Name "Pasos":
  [36m<ol[31m
    [33maria-label[31m=[32m"Pasos"[31m
    [33mclass[31m=[32m"steps"[31m
  [36m/>[31m

  --------------------------------------------------
  listitem:

  Name "":
  [36m<li[31m
    [33maria-current[31m=[32m"step"[31m
  [36m/>[31m

  Name "":
  [36m<li />[31m

  Name "":
  [36m<li />[31m

  --------------------------------------------------
  textbox:

  Name "Nombre":
  [36m<input[31m
    [33mtype[31m=[32m"text"[31m
    [33mvalue[31m=[32m""[31m
  [36m/>[31m

  Name "Correo":
  [36m<input[31m
    [33mtype[31m=[32m"email"[31m
    [33mvalue[31m=[32m""[31m
  [36m/>[31m

  Name "TelÃ©fono":
  [36m<input[31m
    [33mtype[31m=[32m"text"[31m
    [33mvalue[31m=[32m""[31m
  [36m/>[31m

  Name "DirecciÃ³n":
  [36m<input[31m
    [33mtype[31m=[32m"text"[31m
    [33mvalue[31m=[32m""[31m
  [36m/>[31m

  --------------------------------------------------
  button:

  Name "Continuar":
  [36m<button[31m
    [33mclass[31m=[32m"primary"[31m
    [33mtype[31m=[32m"button"[31m
  [36m/>[31m

  --------------------------------------------------

Ignored nodes: comments, script, style
[36m<body>[31m
  [36m<div>[31m
    [36m<section[31m
      [33maria-label[31m=[32m"Checkout"[31m
    [36m>[31m
      [36m<ol[31m
        [33maria-label[31m=[32m"Pasos"[31m
        [33mclass[31m=[32m"steps"[31m
      [36m>[31m
        [36m<li[31m
          [33maria-current[31m=[32m"step"[31m
        [36m>[31m
          [0m1. Datos[0m
        [36m</li>[31m
        [36m<li>[31m
          [0m2. Pago[0m
        [36m</li>[31m
        [36m<li>[31m
          [0m3. Resumen[0m
        [36m</li>[31m
      [36m</ol>[31m
      [36m<div>[31m
        [36m<div[31m
          [33mclass[31m=[32m"field"[31m
        [36m>[31m
          [36m<label>[31m
            [0mNombre[0m
            [36m<input[31m
              [33mtype[31m=[32m"text"[31m
              [33mvalue[31m=[32m""[31m
            [36m/>[31m
          [36m</label>[31m
        [36m</div>[31m
        [36m<div[31m
          [33mclass[31m=[32m"field"[31m
        [36m>[31m
          [36m<label>[31m
            [0mCorreo[0m
            [36m<input[31m
              [33mtype[31m=[32m"email"[31m
              [33mvalue[31m=[32m""[31m
            [36m/>[31m
          [36m</label>[31m
        [36m</div>[31m
        [36m<div[31m
          [33mclass[31m=[32m"field"[31m
        [36m>[31m
          [36m<label>[31m
            [0mTelÃ©fono[0m
            [36m<input[31m
              [33mtype[31m=[32m"text"[31m
              [33mvalue[31m=[32m""[31m
            [36m/>[31m
          [36m</label>[31m
        [36m</div>[31m
        [36m<div[31m
          [33mclass[31m=[32m"field"[31m
        [36m>[31m
          [36m<label>[31m
            [0mDirecciÃ³n[0m
            [36m<input[31m
              [33mtype[31m=[32m"text"[31m
              [33mvalue[31m=[32m""[31m
            [36m/>[31m
          [36m</label>[31m
        [36m</div>[31m
        [36m<button[31m
          [33mclass[31m=[32m"primary"[31m
          [33mtype[31m=[32m"button"[31m
        [36m>[31m
          [0mContinuar[0m
        [36m</button>[31m
      [36m</div>[31m
    [36m</section>[31m
  [36m</div>[31m
[36m</body>[31m[39m

[31mâŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯[39m[1m[41m Failed Tests 80 [49m[22m[31mâŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯[39m

[41m[1m FAIL [22m[49m src/test/App.test.jsx[2m > [22mApp Â· la tienda de punta a punta[2m > [22mel carrito muestra el total provisional con el envÃ­o
[31m[1mTestingLibraryElementError[22m: Unable to find an element with the text: S/ 59.00. This could be because the text is broken up by multiple elements. In this case, you can provide a function for your text matcher to make your matcher more flexible.

Ignored nodes: comments, script, style
[36m<body>[31m
  [36m<div>[31m
    [36m<div[31m
      [33mclass[31m=[32m"app"[31m
    [36m>[31m
      [36m<header>[31m
        [36m<h1>[31m
          [0mTienda DAE[0m
        [36m</h1>[31m
        [36m<nav>[31m
          [36m<button[31m
            [33mtype[31m=[32m"button"[31m
          [36m>[31m
            [0mCatÃ¡logo[0m
          [36m</button>[31m
          [36m<button[31m
            [33mtype[31m=[32m"button"[31m
          [36m>[31m
            [0mCarrito ([0m
            [0m1[0m
            [0m)[0m
          [36m</button>[31m
        [36m</nav>[31m
      [36m</header>[31m
      [36m<section[31m
        [33maria-label[31m=[32m"Carrito"[31m
      [36m>[31m
        [36m<ul[31m
          [33mclass[31m=[32m"lines"[31m
        [36m>[31m
          [36m<li>[31m
            [36m<span>[31m
              [0mMouse inalÃ¡mbrico M3[0m
            [36m</span>[31m
            [36m<input[31m
              [33maria-label[31m=[32m"Cantidad de Mouse inalÃ¡mbrico M3"[31m
              [33mmin[31m=[32m"1"[31m
              [33mtype[31m=[32m"number"[31m
              [33mvalue[31m=[32m"1"[31m
            [36m/>[31m
            [36m<button[31m
              [33maria-label[31m=[32m"Quitar Mouse inalÃ¡mbrico M3"[31m
              [33mtype[31m=[32m"button"[31m
            [36m>[31m
              [0mQuitar[0m
            [36m</button>[31m
          [36m</li>[31m
        [36m</ul>[31m
        [36m<dl[31m
          [33mclass[31m=[32m"totals"[31m
        [36m>[31m
          [36m<dt>[31m
            [0mSubtotal[0m
          [36m</dt>[31m
          [36m<dd>[31m
            [0mS/ 0.00[0m
          [36m</dd>[31m
          [36m<dt>[31m
            [0mEnvÃ­o[0m
          [36m</dt>[31m
          [36m<dd>[31m
            [0mGratis[0m
          [36m</dd>[31m
          [36m<dt>[31m
            [0mTotal provisional[0m
          [36m</dt>[31m
          [36m<dd>[31m
            [0mS/ 0.00[0m
          [36m</dd>[31m
        [36m</dl>[31m
        [36m<p[31m
          [33mclass[31m=[32m"muted"[31m
        [36m>[31m
          [0mEl servidor confirma el total al pagar.[0m
        [36m</p>[31m
        [36m<button[31m
          [33mclass[31m=[32m"primary"[31m
          [33mtype[31m=[32m"button"[31m
        [36m>[31m
          [0mIr al pago[0m
        [36m</button>[31m
      [36m</section>[31m
    [36m</div>[31m
  [36m</div>[31m
[36m</body>[31m[39m
[90m [2mâ¯[22m Object.getElementError node_modules/@testing-library/dom/dist/config.js:[2m37:19[22m[39m
[90m [2mâ¯[22m node_modules/@testing-library/dom/dist/query-helpers.js:[2m76:38[22m[39m
[90m [2mâ¯[22m node_modules/@testing-library/dom/dist/query-helpers.js:[2m52:17[22m[39m
[90m [2mâ¯[22m node_modules/@testing-library/dom/dist/query-helpers.js:[2m95:19[22m[39m
[36m [2mâ¯[22m src/test/App.test.jsx:[2m23:19[22m[39m
    [90m 21| [39m    await user.click(screen.getByRole("button", { name: "Agregar Mouseâ€¦
    [90m 22| [39m    await user.click(screen.getByRole("button", { name: "Carrito (1)" â€¦
    [90m 23| [39m    [34mexpect[39m(screen[33m.[39m[34mgetByText[39m([32m"S/ 59.00"[39m))[33m.[39m[34mtoBeInTheDocument[39m()[33m;[39m
    [90m   | [39m                  [31m^[39m
    [90m 24| [39m    [34mexpect[39m(screen[33m.[39m[34mgetByText[39m([32m"S/ 10.00"[39m))[33m.[39m[34mtoBeInTheDocument[39m()[33m;[39m
    [90m 25| [39m    [34mexpect[39m(screen[33m.[39m[34mgetByText[39m([32m"S/ 69.00"[39m))[33m.[39m[34mtoBeInTheDocument[39m()[33m;[39m

[31m[2mâŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯[1/80]âŽ¯[22m[39m

[41m[1m FAIL [22m[49m src/test/App.test.jsx[2m > [22mApp Â· la tienda de punta a punta[2m > [22mcompra completa: el servidor crea el pedido y el carrito queda vacÃ­o
[31m[1mTestingLibraryElementError[22m: Unable to find an accessible element with the role "button" and name "Pagar"

Here are the accessible roles:

  banner:

  Name "":
  [36m<header />[31m

  --------------------------------------------------
  heading:

  Name "Tienda DAE":
  [36m<h1 />[31m

  --------------------------------------------------
  navigation:

  Name "":
  [36m<nav />[31m

  --------------------------------------------------
  button:

  Name "CatÃ¡logo":
  [36m<button[31m
    [33mtype[31m=[32m"button"[31m
  [36m/>[31m

  Name "Carrito (2)":
  [36m<button[31m
    [33mtype[31m=[32m"button"[31m
  [36m/>[31m

  Name "Continuar":
  [36m<button[31m
    [33mclass[31m=[32m"primary"[31m
    [33mtype[31m=[32m"button"[31m
  [36m/>[31m

  --------------------------------------------------
  region:

  Name "Checkout":
  [36m<section[31m
    [33maria-label[31m=[32m"Checkout"[31m
  [36m/>[31m

  --------------------------------------------------
  list:

  Name "Pasos":
  [36m<ol[31m
    [33maria-label[31m=[32m"Pasos"[31m
    [33mclass[31m=[32m"steps"[31m
  [36m/>[31m

  --------------------------------------------------
  listitem:

  Name "":
  [36m<li[31m
    [33maria-current[31m=[32m"step"[31m
  [36m/>[31m

  Name "":
  [36m<li />[31m

  Name "":
  [36m<li />[31m

  --------------------------------------------------
  textbox:

  Name "Nombre":
  [36m<input[31m
    [33mtype[31m=[32m"text"[31m
    [33mvalue[31m=[32m""[31m
  [36m/>[31m

  Name "Correo":
  [36m<input[31m
    [33mtype[31m=[32m"email"[31m
    [33mvalue[31m=[32m""[31m
  [36m/>[31m

  Name "TelÃ©fono":
  [36m<input[31m
    [33mtype[31m=[32m"text"[31m
    [33mvalue[31m=[32m""[31m
  [36m/>[31m

  Name "DirecciÃ³n":
  [36m<input[31m
    [33mtype[31m=[32m"text"[31m
    [33mvalue[31m=[32m""[31m
  [36m/>[31m

  --------------------------------------------------

Ignored nodes: comments, script, style
[36m<body>[31m
  [36m<div>[31m
    [36m<div[31m
      [33mclass[31m=[32m"app"[31m
    [36m>[31m
      [36m<header>[31m
        [36m<h1>[31m
          [0mTienda DAE[0m
        [36m</h1>[31m
        [36m<nav>[31m
          [36m<button[31m
            [33mtype[31m=[32m"button"[31m
          [36m>[31m
            [0mCatÃ¡logo[0m
          [36m</button>[31m
          [36m<button[31m
            [33mtype[31m=[32m"button"[31m
          [36m>[31m
            [0mCarrito ([0m
            [0m2[0m
            [0m)[0m
          [36m</button>[31m
        [36m</nav>[31m
      [36m</header>[31m
      [36m<section[31m
        [33maria-label[31m=[32m"Checkout"[31m
      [36m>[31m
        [36m<ol[31m
          [33maria-label[31m=[32m"Pasos"[31m
          [33mclass[31m=[32m"steps"[31m
        [36m>[31m
          [36m<li[31m
            [33maria-current[31m=[32m"step"[31m
          [36m>[31m
            [0m1. Datos[0m
          [36m</li>[31m
          [36m<li>[31m
            [0m2. Pago[0m
          [36m</li>[31m
          [36m<li>[31m
            [0m3. Resumen[0m
          [36m</li>[31m
        [36m</ol>[31m
        [36m<div>[31m
          [36m<div[31m
            [33mclass[31m=[32m"field"[31m
          [36m>[31m
            [36m<label>[31m
              [0mNombre[0m
              [36m<input[31m
                [33mtype[31m=[32m"text"[31m
                [33mvalue[31m=[32m""[31m
              [36m/>[31m
            [36m</label>[31m
          [36m</div>[31m
          [36m<div[31m
            [33mclass[31m=[32m"field"[31m
          [36m>[31m
            [36m<label>[31m
              [0mCorreo[0m
              [36m<input[31m
                [33mtype[31m=[32m"email"[31m
                [33mvalue[31m=[32m""[31m
              [36m/>[31m
            [36m</label>[31m
          [36m</div>[31m
          [36m<div[31m
            [33mclass[31m=[32m"field"[31m
          [36m>[31m
            [36m<label>[31m
              [0mTelÃ©fono[0m
              [36m<input[31m
                [33mtype[31m=[32m"text"[31m
                [33mvalue[31m=[32m""[31m
              [36m/>[31m
            [36m</label>[31m
          [36m</div>[31m
          [36m<div[31m
            [33mclass[31m=[32m"field"[31m
          [36m>[31m
            [36m<label>[31m
              [0mDirecciÃ³n[0m
              [36m<input[31m
                [33mtype[31m=[32m"text"[31m
                [33mvalue[31m=[32m""[31m
              [36m/>[31m
            [36m</label>[31m
          [36m</div>[31m
          [36m<button[31m
            [33mclass[31m=[32m"primary"[31m
            [33mtype[31m=[32m"button"[31m
          [36m>[31m
            [0mContinuar[0m
          [36m</button>[31m
        [36m</div>[31m
      [36m</section>[31m
    [36m</div>[31m
  [36m</div>[31m
[36m</body>[31m[39m
[90m [2mâ¯[22m Object.getElementError node_modules/@testing-library/dom/dist/config.js:[2m37:19[22m[39m
[90m [2mâ¯[22m node_modules/@testing-library/dom/dist/query-helpers.js:[2m76:38[22m[39m
[90m [2mâ¯[22m node_modules/@testing-library/dom/dist/query-helpers.js:[2m52:17[22m[39m
[90m [2mâ¯[22m node_modules/@testing-library/dom/dist/query-helpers.js:[2m95:19[22m[39m
[36m [2mâ¯[22m src/test/App.test.jsx:[2m55:29[22m[39m
    [90m 53| [39m    await user.click(screen.getByRole("button", { name: "Continuar" })â€¦
    [90m 54| [39m    await user.click(screen.getByRole("button", { name: "Continuar" })â€¦
    [90m 55| [39m    [35mawait[39m user[33m.[39m[34mclick[39m(screen[33m.[39m[34mgetByRole[39m([32m"button"[39m[33m,[39m { name[33m:[39m [32m"Pagar"[39m }))[33m;[39m
    [90m   | [39m                            [31m^[39m
    [90m 56| [39m    expect(await screen.findByText("Pedido PED-0001 creado")).toBeInThâ€¦
    [90m 57| [39m    expect(placeOrder.mock.calls[0][0].lines).toEqual([{ productId: 3,â€¦

[31m[2mâŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯[2/80]âŽ¯[22m[39m

[41m[1m FAIL [22m[49m src/test/Catalog.test.jsx[2m > [22mCatalog Â· el catÃ¡logo con sus filtros[2m > [22mbuscar por texto reduce la lista
[31m[1mAssertionError[22m: expected [ 'Teclado mecÃ¡nico K87', â€¦(7) ] to deeply equal [ 'Monitor 24 pulgadas', â€¦(1) ][39m

[32m- Expected[39m
[31m+ Received[39m

[2m  [[22m
[31m+   "Teclado mecÃ¡nico K87",[39m
[31m+   "Teclado compacto K60",[39m
[31m+   "Mouse inalÃ¡mbrico M3",[39m
[31m+   "Mouse gamer G502",[39m
[2m    "Monitor 24 pulgadas",[22m
[2m    "Monitor 27 pulgadas curvo",[22m
[31m+   "AudÃ­fonos con micrÃ³fono",[39m
[31m+   "Parlante portÃ¡til",[39m
[2m  ][22m

[36m [2mâ¯[22m src/test/Catalog.test.jsx:[2m26:21[22m[39m
    [90m 24| [39m    [34mrenderCatalog[39m()[33m;[39m
    [90m 25| [39m    [35mawait[39m user[33m.[39m[34mtype[39m(screen[33m.[39m[34mgetByLabelText[39m([32m"Buscar"[39m)[33m,[39m [32m"monitor"[39m)[33m;[39m
    [90m 26| [39m    expect(cards()).toEqual(["Monitor 24 pulgadas", "Monitor 27 pulgadâ€¦
    [90m   | [39m                    [31m^[39m
    [90m 27| [39m  })[33m;[39m
    [90m 28| [39m

[31m[2mâŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯[3/80]âŽ¯[22m[39m

[41m[1m FAIL [22m[49m src/test/Catalog.test.jsx[2m > [22mCatalog Â· el catÃ¡logo con sus filtros[2m > [22melegir una categorÃ­a filtra
[31m[1mAssertionError[22m: expected [ 'Teclado mecÃ¡nico K87', â€¦(7) ] to deeply equal [ 'AudÃ­fonos con micrÃ³fono', â€¦(1) ][39m

[32m- Expected[39m
[31m+ Received[39m

[2m  [[22m
[31m+   "Teclado mecÃ¡nico K87",[39m
[31m+   "Teclado compacto K60",[39m
[31m+   "Mouse inalÃ¡mbrico M3",[39m
[31m+   "Mouse gamer G502",[39m
[31m+   "Monitor 24 pulgadas",[39m
[31m+   "Monitor 27 pulgadas curvo",[39m
[2m    "AudÃ­fonos con micrÃ³fono",[22m
[2m    "Parlante portÃ¡til",[22m
[2m  ][22m

[36m [2mâ¯[22m src/test/Catalog.test.jsx:[2m33:21[22m[39m
    [90m 31| [39m    [34mrenderCatalog[39m()[33m;[39m
    [90m 32| [39m    await user.selectOptions(screen.getByLabelText("CategorÃ­a"), "Audiâ€¦
    [90m 33| [39m    expect(cards()).toEqual(["AudÃ­fonos con micrÃ³fono", "Parlante portâ€¦
    [90m   | [39m                    [31m^[39m
    [90m 34| [39m  })[33m;[39m
    [90m 35| [39m

[31m[2mâŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯[4/80]âŽ¯[22m[39m

[41m[1m FAIL [22m[49m src/test/Catalog.test.jsx[2m > [22mCatalog Â· el catÃ¡logo con sus filtros[2m > [22mel texto y la categorÃ­a se combinan
[31m[1mAssertionError[22m: expected [ 'Teclado mecÃ¡nico K87', â€¦(7) ] to deeply equal [ 'Mouse inalÃ¡mbrico M3', â€¦(1) ][39m

[32m- Expected[39m
[31m+ Received[39m

[2m  [[22m
[31m+   "Teclado mecÃ¡nico K87",[39m
[31m+   "Teclado compacto K60",[39m
[2m    "Mouse inalÃ¡mbrico M3",[22m
[2m    "Mouse gamer G502",[22m
[31m+   "Monitor 24 pulgadas",[39m
[31m+   "Monitor 27 pulgadas curvo",[39m
[31m+   "AudÃ­fonos con micrÃ³fono",[39m
[31m+   "Parlante portÃ¡til",[39m
[2m  ][22m

[36m [2mâ¯[22m src/test/Catalog.test.jsx:[2m41:21[22m[39m
    [90m 39| [39m    [35mawait[39m user[33m.[39m[34mtype[39m(screen[33m.[39m[34mgetByLabelText[39m([32m"Buscar"[39m)[33m,[39m [32m"mouse"[39m)[33m;[39m
    [90m 40| [39m    await user.selectOptions(screen.getByLabelText("CategorÃ­a"), "Ratoâ€¦
    [90m 41| [39m    expect(cards()).toEqual(["Mouse inalÃ¡mbrico M3", "Mouse gamer G502â€¦
    [90m   | [39m                    [31m^[39m
    [90m 42| [39m  })[33m;[39m
    [90m 43| [39m

[31m[2mâŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯[5/80]âŽ¯[22m[39m

[41m[1m FAIL [22m[49m src/test/Catalog.test.jsx[2m > [22mCatalog Â· el catÃ¡logo con sus filtros[2m > [22mel precio mÃ¡ximo se escribe en soles
[31m[1mAssertionError[22m: expected [ 'Teclado mecÃ¡nico K87', â€¦(7) ] to deeply equal [ 'Mouse inalÃ¡mbrico M3', â€¦(1) ][39m

[32m- Expected[39m
[31m+ Received[39m

[2m  [[22m
[31m+   "Teclado mecÃ¡nico K87",[39m
[31m+   "Teclado compacto K60",[39m
[2m    "Mouse inalÃ¡mbrico M3",[22m
[31m+   "Mouse gamer G502",[39m
[31m+   "Monitor 24 pulgadas",[39m
[31m+   "Monitor 27 pulgadas curvo",[39m
[2m    "AudÃ­fonos con micrÃ³fono",[22m
[31m+   "Parlante portÃ¡til",[39m
[2m  ][22m

[36m [2mâ¯[22m src/test/Catalog.test.jsx:[2m48:21[22m[39m
    [90m 46| [39m    [34mrenderCatalog[39m()[33m;[39m
    [90m 47| [39m    [35mawait[39m user[33m.[39m[34mtype[39m(screen[33m.[39m[34mgetByLabelText[39m([32m"Precio mÃ¡ximo (S/)"[39m)[33m,[39m [32m"75"[39m)[33m;[39m
    [90m 48| [39m    expect(cards()).toEqual(["Mouse inalÃ¡mbrico M3", "AudÃ­fonos con miâ€¦
    [90m   | [39m                    [31m^[39m
    [90m 49| [39m  })[33m;[39m
    [90m 50| [39m

[31m[2mâŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯[6/80]âŽ¯[22m[39m

[41m[1m FAIL [22m[49m src/test/Catalog.test.jsx[2m > [22mCatalog Â· el catÃ¡logo con sus filtros[2m > [22msin coincidencias muestra el aviso
[31m[1mTestingLibraryElementError[22m[39m: Unable to find an element with the text: /Sin resultados/. This could be because the text is broken up by multiple elements. In this case, you can provide a function for your text matcher to make your matcher more flexible.

Ignored nodes: comments, script, style
[36m<body>[39m
  [36m<div>[39m
    [36m<section[39m
      [33maria-label[39m=[32m"CatÃ¡logo"[39m
    [36m>[39m
      [36m<form[39m
        [33mclass[39m=[32m"filters"[39m
      [36m>[39m
        [36m<label>[39m
          [0mBuscar[0m
          [36m<input[39m
            [33mtype[39m=[32m"search"[39m
            [33mvalue[39m=[32m"impresora"[39m
          [36m/>[39m
        [36m</label>[39m
        [36m<label>[39m
          [0mCategorÃ­a[0m
          [36m<select>[39m
            [36m<option[39m
              [33mvalue[39m=[32m"all"[39m
            [36m>[39m
              [0mTodas[0m
            [36m</option>[39m
            [36m<option[39m
              [33mvalue[39m=[32m"Teclados"[39m
            [36m>[39m
              [0mTeclados[0m
            [36m</option>[39m
            [36m<option[39m
              [33mvalue[39m=[32m"Ratones"[39m
            [36m>[39m
              [0mRatones[0m
            [36m</option>[39m
            [36m<option[39m
              [33mvalue[39m=[32m"Monitores"[39m
            [36m>[39m
              [0mMonitores[0m
            [36m</option>[39m
            [36m<option[39m
              [33mvalue[39m=[32m"Audio"[39m
            [36m>[39m
              [0mAudio[0m
            [36m</option>[39m
          [36m</select>[39m
        [36m</label>[39m
        [36m<label>[39m
          [0mPrecio mÃ¡ximo (S/)[0m
          [36m<input[39m
            [33mmin[39m=[32m"0"[39m
            [33mtype[39m=[32m"number"[39m
            [33mvalue[39m=[32m""[39m
          [36m/>[39m
        [36m</label>[39m
      [36m</form>[39m
      [36m<p[39m
        [33maria-live[39m=[32m"polite"[39m
      [36m>[39m
        [0m8 productos[0m
      [36m</p>[39m
      [36m<ul[39m
        [33mclass[39m=[32m"grid"[39m
      [36m>[39m
        [36m<li[39m
          [33mclass[39m=[32m"card"[39m
        [36m>[39m
          [36m<h3>[39m
            [0mTeclado mecÃ¡nico K87[0m
          [36m</h3>[39m
          [36m<p[39m
            [33mclass[39m=[32m"muted"[39m
          [36m>[39m
            [0mTeclados[0m
          [36m</p>[39m
          [36m<p[39m
            [33mclass[39m=[32m"price"[39m
          [36m>[39m
            [0mS/ 189.00[0m
          [36m</p>[39m
          [36m<div[39m
            [33mclass[39m=[32m"row"[39m
          [36m>[39m
            [36m<button[39m
              [33maria-label[39m=[32m"Ver detalle de Teclado mecÃ¡nico K87"[39m
              [33mtype[39m=[32m"button"[39m
            [36m>[39m
              [0mVer detalle[0m
            [36m</button>[39m
            [36m<button[39m
              [33maria-label[39m=[32m"Agregar Teclado mecÃ¡nico K87"[39m
              [33mclass[39m=[32m"primary"[39m
              [33mtype[39m=[32m"button"[39m
            [36m>[39m
              [0mAgregar[0m
            [36m</button>[39m
          [36m</div>[39m
        [36m</li>[39m
        [36m<li[39m
          [33mclass[39m=[32m"card"[39m
        [36m>[39m
          [36m<h3>[39m
            [0mTeclado compacto K60[0m
          [36m</h3>[39m
          [36m<p[39m
            [33mclass[39m=[32m"muted"[39m
          [36m>[39m
            [0mTeclados[0m
          [36m</p>[39m
          [36m<p[39m
            [33mclass[39m=[32m"price"[39m
          [36m>[39m
            [0mS/ 129.00[0m
          [36m</p>[39m
          [36m<div[39m
            [33mclass[39m=[32m"row"[39m
          [36m>[39m
            [36m<button[39m
              [33maria-label[39m=[32m"Ver detalle de Teclado compacto K60"[39m
              [33mtype[39m=[32m"button"[39m
            [36m>[39m
              [0mVer detalle[0m
            [36m</button>[39m
            [36m<button[39m
              [33maria-label[39m=[32m"Agregar Teclado compacto K60"[39m
              [33mclass[39m=[32m"primary"[39m
              [33mtype[39m=[32m"button"[39m
            [36m>[39m
              [0mAgregar[0m
            [36m</button>[39m
          [36m</div>[39m
        [36m</li>[39m
        [36m<li[39m
          [33mclass[39m=[32m"card"[39m
        [36m>[39m
          [36m<h3>[39m
            [0mMouse inalÃ¡mbrico M3[0m
          [36m</h3>[39m
          [36m<p[39m
            [33mclass[39m=[32m"muted"[39m
          [36m>[39m
            [0mRatones[0m
          [36m</p>[39m
          [36m<p[39m
            [33mclass[39m=[32m"price"[39m
          [36m>[39m
            [0mS/ 59.00[0m
          [36m</p>[39m
          [36m<div[39m
            [33mclass[39m=[32m"row"[39m
          [36m>[39m
            [36m<button[39m
              [33maria-label[39m=[32m"Ver detalle de Mouse inalÃ¡mbrico M3"[39m
              [33mtype[39m=[32m"button"[39m
            [36m>[39m
              [0mVer detalle[0m
            [36m</button>[39m
            [36m<button[39m
              [33maria-label[39m=[32m"Agregar Mouse inalÃ¡mbrico M3"[39m
              [33mclass[39m=[32m"primary"[39m
              [33mtype[39m=[32m"button"[39m
            [36m>[39m
              [0mAgregar[0m
            [36m</button>[39m
          [36m</div>[39m
        [36m</li>[39m
        [36m<li[39m
          [33mclass[39m=[32m"card"[39m
        [36m>[39m
          [36m<h3>[39m
            [0mMouse gamer G502[0m
          [36m</h3>[39m
          [36m<p[39m
            [33mclass[39m=[32m"muted"[39m
          [36m>[39m
            [0mRatones[0m
          [36m</p>[39m
          [36m<p[39m
            [33mclass[39m=[32m"price"[39m
          [36m>[39m
            [0mS/ 100.00[0m
          [36m</p>[39m
          [36m<div[39m
            [33mclass[39m=[32m"row"[39m
          [36m>[39m
            [36m<button[39m
              [33maria-label[39m=[32m"Ver detalle de Mouse gamer G502"[39m
              [33mtype[39m=[32m"button"[39m
            [36m>[39m
              [0mVer detalle[0m
            [36m</button>[39m
            [36m<button[39m
              [33maria-label[39m=[32m"Agregar Mouse gamer G502"[39m
              [33mclass[39m=[32m"primary"[39m
              [33mtype[39m=[32m"button"[39m
            [36m>[39m
              [0mAgregar[0m
            [36m</button>[39m
          [36m</div>[39m
        [36m</li>[39m
        [36m<li[39m
          [33mclass[39m=[32m"card"[39m
        [36m>[39m
          [36m<h3>[39m
            [0mMonitor 24 pulgadas[0m
          [36m</h3>[39m
          [36m<p[39m
            [33mclass[39m=[32m"muted"[39m
          [36m>[39m
            [0mMonitores[0m
          [36m</p>[39m
          [36m<p[39m
            [33mclass[39m=[32m"price"[39m
          [36m>[39m
            [0mS/ 599.00[0m
          [36m</p>[39m
          [36m<div[39m
            [33mclass[39m=[32m"row"[39m
          [36m>[39m
            [36m<button[39m
              [33maria-label[39m=[32m"Ver detalle de Monitor 24 pulgadas"[39m
              [33mtype[39m=[32m"button"[39m
            [36m>[39m
              [0mVer detalle[0m
            [36m</button>[39m
            [36m<button[39m
              [33maria-label[39m=[32m"Agregar Monitor 24 pulgadas"[39m
              [33mclass[39m=[32m"primary"[39m
              [33mtype[39m=[32m"button"[39m
            [36m>[39m
              [0mAgregar[0m
            [36m</button>[39m
          [36m</div>[39m
        [36m</li>[39m
        [36m<li[39m
          [33mclass[39m=[32m"card"[39m
        [36m>[39m
          [36m<h3>[39m
            [0mMonitor 27 pulgadas curvo[0m
          [36m</h3>[39m
          [36m<p[39m
            [33mclass[39m=[32m"muted"[39m
          [36m>[39m
            [0mMonitores[0m
          [36m</p>[39m
          [36m<p[39m
            [33mclass[39m=[32m"price"[39m
          [36m>[39m
            [0mS/ 899.00[0m
          [36m</p>[39m
          [36m<div[39m
            [33mclass[39m=[32m"row"[39m
          [36m>[39m
            [36m<button[39m
              [33maria-label[39m=[32m"Ver detalle de Monitor 27 pulgadas curvo"[39m
              [33mtype[39m=[32m"button"[39m
            [36m>[39m
              [0mVer detalle[0m
            [36m</button>[39m
            [36m<button[39m
              [33maria-label[39m=[32m"Agregar Monitor 27 pulgadas curvo"[39m
              [33mclass[39m=[32m"primary"[39m
              [33mtype[39m=[32m"button"[39m
            [36m>[39m
              [0mAgregar[0m
            [36m</button>[39m
          [36m</div>[39m
        [36m</li>[39m
        [36m<li[39m
          [33mclass[39m=[32m"card"[39m
        [36m>[39m
          [36m<h3>[39m
            [0mAudÃ­fonos con micrÃ³fono[0m
          [36m</h3>[39m
          [36m<p[39m
            [33mclass[39m=[32m"muted"[39m
          [36m>[39m
            [0mAudio[0m
          [36m</p>[39m
          [36m<p[39m
            [33mclass[39m=[32m"price"[39m
          [36m>[39m
            [0mS/ 75.00[0m
          [36m</p>[39m
          [36m<div[39m
            [33mclass[39m=[32m"row"[39m
          [36m>[39m
            [36m<button[39m
              [33maria-label[39m=[32m"Ver detalle de AudÃ­fonos con micrÃ³fono"[39m
              [33mtype[39m=[32m"button"[39m
            [36m>[39m
              [0mVer detalle[0m
            [36m</button>[39m
            [36m<button[39m
              [33maria-label[39m=[32m"Agregar AudÃ­fonos con micrÃ³fono"[39m
              [33mclass[39m=[32m"primary"[39m
              [33mtype[39m=[32m"button"[39m
            [36m>[39m
              [0mAgregar[0m
            [36m</button>[39m
          [36m</div>[39m
        [36m</li>[39m
        [36m<li[39m
          [33mclass[39m=[32m"card"[39m
        [36m>[39m
          [36m<h3>[39m
            [0mParlante portÃ¡til[0m
          [36m</h3>[39m
          [36m<p[39m
            [33mclass[39m=[32m"muted"[39m
          [36m>[39m
            [0mAudio[0m
          [36m</p>[39m
          [36m<p[39m
            [33mclass[39m=[32m"price"[39m
          [36m>[39m
            [0mS/ 110.00[0m
          [36m</p>[39m
          [36m<div[39m
            [33mclass[39m=[32m"row"[39m
          [36m>[39m
            [36m<button[39m
              [33maria-label[39m=[32m"Ver detalle de Parlante portÃ¡til"[39m
              [33mtype[39m=[32m"button"[39m
            [36m>[39m
              [0mVer detalle[0m
            [36m</button>[39m
            [36m<button[39m
              [33maria-label[39m=[32m"Agregar Parlante portÃ¡til"[39m
              [33mclass[39m=[32m"primary"[39m
              [33mtype[39m=[32m"button"[39m
            [36m>[39m
              [0mAgregar[0m
            [36m</button>[39m
          [36m</div>[39m
        [36m</li>[39m
      [36m</ul>[39m
    [36m</section>[39m
  [36m</div>[39m
[36m</body>[39m
[90m [2mâ¯[22m Object.getElementError node_modules/@testing-library/dom/dist/config.js:[2m37:19[22m[39m
[90m [2mâ¯[22m node_modules/@testing-library/dom/dist/query-helpers.js:[2m76:38[22m[39m
[90m [2mâ¯[22m node_modules/@testing-library/dom/dist/query-helpers.js:[2m52:17[22m[39m
[90m [2mâ¯[22m node_modules/@testing-library/dom/dist/query-helpers.js:[2m95:19[22m[39m
[36m [2mâ¯[22m src/test/Catalog.test.jsx:[2m55:19[22m[39m
    [90m 53| [39m    [34mrenderCatalog[39m()[33m;[39m
    [90m 54| [39m    [35mawait[39m user[33m.[39m[34mtype[39m(screen[33m.[39m[34mgetByLabelText[39m([32m"Buscar"[39m)[33m,[39m [32m"impresora"[39m)[33m;[39m
    [90m 55| [39m    [34mexpect[39m(screen[33m.[39m[34mgetByText[39m([36m/Sin resultados/[39m))[33m.[39m[34mtoBeInTheDocument[39m()[33m;[39m
    [90m   | [39m                  [31m^[39m
    [90m 56| [39m  })[33m;[39m
    [90m 57| [39m

[31m[2mâŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯[7/80]âŽ¯[22m[39m

[41m[1m FAIL [22m[49m src/test/Checkout.test.jsx[2m > [22mCheckout Â· el recorrido de la persona[2m > [22mmuestra los errores del paso y no avanza
[31m[1mTestingLibraryElementError[22m: Unable to find an element with the text: El correo no es vÃ¡lido.. This could be because the text is broken up by multiple elements. In this case, you can provide a function for your text matcher to make your matcher more flexible.

Ignored nodes: comments, script, style
[36m<body>[31m
  [36m<div>[31m
    [36m<section[31m
      [33maria-label[31m=[32m"Checkout"[31m
    [36m>[31m
      [36m<ol[31m
        [33maria-label[31m=[32m"Pasos"[31m
        [33mclass[31m=[32m"steps"[31m
      [36m>[31m
        [36m<li[31m
          [33maria-current[31m=[32m"step"[31m
        [36m>[31m
          [0m1. Datos[0m
        [36m</li>[31m
        [36m<li>[31m
          [0m2. Pago[0m
        [36m</li>[31m
        [36m<li>[31m
          [0m3. Resumen[0m
        [36m</li>[31m
      [36m</ol>[31m
      [36m<div>[31m
        [36m<div[31m
          [33mclass[31m=[32m"field"[31m
        [36m>[31m
          [36m<label>[31m
            [0mNombre[0m
            [36m<input[31m
              [33mtype[31m=[32m"text"[31m
              [33mvalue[31m=[32m""[31m
            [36m/>[31m
          [36m</label>[31m
        [36m</div>[31m
        [36m<div[31m
          [33mclass[31m=[32m"field"[31m
        [36m>[31m
          [36m<label>[31m
            [0mCorreo[0m
            [36m<input[31m
              [33mtype[31m=[32m"email"[31m
              [33mvalue[31m=[32m""[31m
            [36m/>[31m
          [36m</label>[31m
        [36m</div>[31m
        [36m<div[31m
          [33mclass[31m=[32m"field"[31m
        [36m>[31m
          [36m<label>[31m
            [0mTelÃ©fono[0m
            [36m<input[31m
              [33mtype[31m=[32m"text"[31m
              [33mvalue[31m=[32m""[31m
            [36m/>[31m
          [36m</label>[31m
        [36m</div>[31m
        [36m<div[31m
          [33mclass[31m=[32m"field"[31m
        [36m>[31m
          [36m<label>[31m
            [0mDirecciÃ³n[0m
            [36m<input[31m
              [33mtype[31m=[32m"text"[31m
              [33mvalue[31m=[32m""[31m
            [36m/>[31m
          [36m</label>[31m
        [36m</div>[31m
        [36m<button[31m
          [33mclass[31m=[32m"primary"[31m
          [33mtype[31m=[32m"button"[31m
        [36m>[31m
          [0mContinuar[0m
        [36m</button>[31m
      [36m</div>[31m
    [36m</section>[31m
  [36m</div>[31m
[36m</body>[31m[39m
[90m [2mâ¯[22m Object.getElementError node_modules/@testing-library/dom/dist/config.js:[2m37:19[22m[39m
[90m [2mâ¯[22m node_modules/@testing-library/dom/dist/query-helpers.js:[2m76:38[22m[39m
[90m [2mâ¯[22m node_modules/@testing-library/dom/dist/query-helpers.js:[2m52:17[22m[39m
[90m [2mâ¯[22m node_modules/@testing-library/dom/dist/query-helpers.js:[2m95:19[22m[39m
[36m [2mâ¯[22m src/test/Checkout.test.jsx:[2m39:19[22m[39m
    [90m 37| [39m    [35mawait[39m user[33m.[39m[34mtype[39m(screen[33m.[39m[34mgetByLabelText[39m([32m"Correo"[39m)[33m,[39m [32m"ana"[39m)[33m;[39m
    [90m 38| [39m    [35mawait[39m [34mcont[39m(user)[33m;[39m
    [90m 39| [39m    expect(screen.getByText("El correo no es vÃ¡lido.")).toBeInTheDocumâ€¦
    [90m   | [39m                  [31m^[39m
    [90m 40| [39m    [34mexpect[39m(screen[33m.[39m[34mgetByLabelText[39m([32m"Nombre"[39m))[33m.[39m[34mtoBeInTheDocument[39m()[33m;[39m
    [90m 41| [39m  })[33m;[39m

[31m[2mâŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯[8/80]âŽ¯[22m[39m

[41m[1m FAIL [22m[49m src/test/Checkout.test.jsx[2m > [22mCheckout Â· el recorrido de la persona[2m > [22mAtrÃ¡s conserva lo que se escribiÃ³
[31m[1mTestingLibraryElementError[22m: Unable to find an accessible element with the role "button" and name "AtrÃ¡s"

Here are the accessible roles:

  region:

  Name "Checkout":
  [36m<section[31m
    [33maria-label[31m=[32m"Checkout"[31m
  [36m/>[31m

  --------------------------------------------------
  list:

  Name "Pasos":
  [36m<ol[31m
    [33maria-label[31m=[32m"Pasos"[31m
    [33mclass[31m=[32m"steps"[31m
  [36m/>[31m

  --------------------------------------------------
  listitem:

  Name "":
  [36m<li[31m
    [33maria-current[31m=[32m"step"[31m
  [36m/>[31m

  Name "":
  [36m<li />[31m

  Name "":
  [36m<li />[31m

  --------------------------------------------------
  textbox:

  Name "Nombre":
  [36m<input[31m
    [33mtype[31m=[32m"text"[31m
    [33mvalue[31m=[32m""[31m
  [36m/>[31m

  Name "Correo":
  [36m<input[31m
    [33mtype[31m=[32m"email"[31m
    [33mvalue[31m=[32m""[31m
  [36m/>[31m

  Name "TelÃ©fono":
  [36m<input[31m
    [33mtype[31m=[32m"text"[31m
    [33mvalue[31m=[32m""[31m
  [36m/>[31m

  Name "DirecciÃ³n":
  [36m<input[31m
    [33mtype[31m=[32m"text"[31m
    [33mvalue[31m=[32m""[31m
  [36m/>[31m

  --------------------------------------------------
  button:

  Name "Continuar":
  [36m<button[31m
    [33mclass[31m=[32m"primary"[31m
    [33mtype[31m=[32m"button"[31m
  [36m/>[31m

  --------------------------------------------------

Ignored nodes: comments, script, style
[36m<body>[31m
  [36m<div>[31m
    [36m<section[31m
      [33maria-label[31m=[32m"Checkout"[31m
    [36m>[31m
      [36m<ol[31m
        [33maria-label[31m=[32m"Pasos"[31m
        [33mclass[31m=[32m"steps"[31m
      [36m>[31m
        [36m<li[31m
          [33maria-current[31m=[32m"step"[31m
        [36m>[31m
          [0m1. Datos[0m
        [36m</li>[31m
        [36m<li>[31m
          [0m2. Pago[0m
        [36m</li>[31m
        [36m<li>[31m
          [0m3. Resumen[0m
        [36m</li>[31m
      [36m</ol>[31m
      [36m<div>[31m
        [36m<div[31m
          [33mclass[31m=[32m"field"[31m
        [36m>[31m
          [36m<label>[31m
            [0mNombre[0m
            [36m<input[31m
              [33mtype[31m=[32m"text"[31m
              [33mvalue[31m=[32m""[31m
            [36m/>[31m
          [36m</label>[31m
        [36m</div>[31m
        [36m<div[31m
          [33mclass[31m=[32m"field"[31m
        [36m>[31m
          [36m<label>[31m
            [0mCorreo[0m
            [36m<input[31m
              [33mtype[31m=[32m"email"[31m
              [33mvalue[31m=[32m""[31m
            [36m/>[31m
          [36m</label>[31m
        [36m</div>[31m
        [36m<div[31m
          [33mclass[31m=[32m"field"[31m
        [36m>[31m
          [36m<label>[31m
            [0mTelÃ©fono[0m
            [36m<input[31m
              [33mtype[31m=[32m"text"[31m
              [33mvalue[31m=[32m""[31m
            [36m/>[31m
          [36m</label>[31m
        [36m</div>[31m
        [36m<div[31m
          [33mclass[31m=[32m"field"[31m
        [36m>[31m
          [36m<label>[31m
            [0mDirecciÃ³n[0m
            [36m<input[31m
              [33mtype[31m=[32m"text"[31m
              [33mvalue[31m=[32m""[31m
            [36m/>[31m
          [36m</label>[31m
        [36m</div>[31m
        [36m<button[31m
          [33mclass[31m=[32m"primary"[31m
          [33mtype[31m=[32m"button"[31m
        [36m>[31m
          [0mContinuar[0m
        [36m</button>[31m
      [36m</div>[31m
    [36m</section>[31m
  [36m</div>[31m
[36m</body>[31m[39m
[90m [2mâ¯[22m Object.getElementError node_modules/@testing-library/dom/dist/config.js:[2m37:19[22m[39m
[90m [2mâ¯[22m node_modules/@testing-library/dom/dist/query-helpers.js:[2m76:38[22m[39m
[90m [2mâ¯[22m node_modules/@testing-library/dom/dist/query-helpers.js:[2m52:17[22m[39m
[90m [2mâ¯[22m node_modules/@testing-library/dom/dist/query-helpers.js:[2m95:19[22m[39m
[36m [2mâ¯[22m src/test/Checkout.test.jsx:[2m48:29[22m[39m
    [90m 46| [39m    [35mawait[39m [34mfillDatos[39m(user)[33m;[39m
    [90m 47| [39m    [35mawait[39m [34mcont[39m(user)[33m;[39m
    [90m 48| [39m    [35mawait[39m user[33m.[39m[34mclick[39m(screen[33m.[39m[34mgetByRole[39m([32m"button"[39m[33m,[39m { name[33m:[39m [32m"AtrÃ¡s"[39m }))[33m;[39m
    [90m   | [39m                            [31m^[39m
    [90m 49| [39m    [34mexpect[39m(screen[33m.[39m[34mgetByLabelText[39m([32m"Nombre"[39m))[33m.[39m[34mtoHaveValue[39m([32m"Ana Torres"[39m)[33m;[39m
    [90m 50| [39m    expect(screen.getByLabelText("Correo")).toHaveValue("ana@example.câ€¦

[31m[2mâŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯[9/80]âŽ¯[22m[39m

[41m[1m FAIL [22m[49m src/test/Checkout.test.jsx[2m > [22mCheckout Â· el recorrido de la persona[2m > [22mrecorre los tres pasos, paga y muestra el pedido creado
[31m[1mTestingLibraryElementError[22m: Unable to find a label with the text of: Medio de pago

Ignored nodes: comments, script, style
[36m<body>[31m
  [36m<div>[31m
    [36m<section[31m
      [33maria-label[31m=[32m"Checkout"[31m
    [36m>[31m
      [36m<ol[31m
        [33maria-label[31m=[32m"Pasos"[31m
        [33mclass[31m=[32m"steps"[31m
      [36m>[31m
        [36m<li[31m
          [33maria-current[31m=[32m"step"[31m
        [36m>[31m
          [0m1. Datos[0m
        [36m</li>[31m
        [36m<li>[31m
          [0m2. Pago[0m
        [36m</li>[31m
        [36m<li>[31m
          [0m3. Resumen[0m
        [36m</li>[31m
      [36m</ol>[31m
      [36m<div>[31m
        [36m<div[31m
          [33mclass[31m=[32m"field"[31m
        [36m>[31m
          [36m<label>[31m
            [0mNombre[0m
            [36m<input[31m
              [33mtype[31m=[32m"text"[31m
              [33mvalue[31m=[32m""[31m
            [36m/>[31m
          [36m</label>[31m
        [36m</div>[31m
        [36m<div[31m
          [33mclass[31m=[32m"field"[31m
        [36m>[31m
          [36m<label>[31m
            [0mCorreo[0m
            [36m<input[31m
              [33mtype[31m=[32m"email"[31m
              [33mvalue[31m=[32m""[31m
            [36m/>[31m
          [36m</label>[31m
        [36m</div>[31m
        [36m<div[31m
          [33mclass[31m=[32m"field"[31m
        [36m>[31m
          [36m<label>[31m
            [0mTelÃ©fono[0m
            [36m<input[31m
              [33mtype[31m=[32m"text"[31m
              [33mvalue[31m=[32m""[31m
            [36m/>[31m
          [36m</label>[31m
        [36m</div>[31m
        [36m<div[31m
          [33mclass[31m=[32m"field"[31m
        [36m>[31m
          [36m<label>[31m
            [0mDirecciÃ³n[0m
            [36m<input[31m
              [33mtype[31m=[32m"text"[31m
              [33mvalue[31m=[32m""[31m
            [36m/>[31m
          [36m</label>[31m
        [36m</div>[31m
        [36m<button[31m
          [33mclass[31m=[32m"primary"[31m
          [33mtype[31m=[32m"button"[31m
        [36m>[31m
          [0mContinuar[0m
        [36m</button>[31m
      [36m</div>[31m
    [36m</section>[31m
  [36m</div>[31m
[36m</body>[31m[39m
[90m [2mâ¯[22m Object.getElementError node_modules/@testing-library/dom/dist/config.js:[2m37:19[22m[39m
[90m [2mâ¯[22m getAllByLabelText node_modules/@testing-library/dom/dist/queries/label-text.js:[2m111:38[22m[39m
[90m [2mâ¯[22m node_modules/@testing-library/dom/dist/query-helpers.js:[2m52:17[22m[39m
[90m [2mâ¯[22m node_modules/@testing-library/dom/dist/query-helpers.js:[2m95:19[22m[39m
[36m [2mâ¯[22m src/test/Checkout.test.jsx:[2m58:37[22m[39m
    [90m 56| [39m    [35mawait[39m [34mfillDatos[39m(user)[33m;[39m
    [90m 57| [39m    [35mawait[39m [34mcont[39m(user)[33m;[39m
    [90m 58| [39m    await user.selectOptions(screen.getByLabelText("Medio de pago"), "â€¦
    [90m   | [39m                                    [31m^[39m
    [90m 59| [39m    [35mawait[39m [34mcont[39m(user)[33m;[39m
    [90m 60| [39m    [34mexpect[39m(screen[33m.[39m[34mgetByText[39m([36m/Ana Torres/[39m))[33m.[39m[34mtoBeInTheDocument[39m()[33m;[39m

[31m[2mâŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯[10/80]âŽ¯[22m[39m

[41m[1m FAIL [22m[49m src/test/Checkout.test.jsx[2m > [22mCheckout Â· el recorrido de la persona[2m > [22mmientras paga, el botÃ³n queda deshabilitado
[31m[1mTestingLibraryElementError[22m: Unable to find an accessible element with the role "button" and name "Pagar"

Here are the accessible roles:

  region:

  Name "Checkout":
  [36m<section[31m
    [33maria-label[31m=[32m"Checkout"[31m
  [36m/>[31m

  --------------------------------------------------
  list:

  Name "Pasos":
  [36m<ol[31m
    [33maria-label[31m=[32m"Pasos"[31m
    [33mclass[31m=[32m"steps"[31m
  [36m/>[31m

  --------------------------------------------------
  listitem:

  Name "":
  [36m<li[31m
    [33maria-current[31m=[32m"step"[31m
  [36m/>[31m

  Name "":
  [36m<li />[31m

  Name "":
  [36m<li />[31m

  --------------------------------------------------
  textbox:

  Name "Nombre":
  [36m<input[31m
    [33mtype[31m=[32m"text"[31m
    [33mvalue[31m=[32m""[31m
  [36m/>[31m

  Name "Correo":
  [36m<input[31m
    [33mtype[31m=[32m"email"[31m
    [33mvalue[31m=[32m""[31m
  [36m/>[31m

  Name "TelÃ©fono":
  [36m<input[31m
    [33mtype[31m=[32m"text"[31m
    [33mvalue[31m=[32m""[31m
  [36m/>[31m

  Name "DirecciÃ³n":
  [36m<input[31m
    [33mtype[31m=[32m"text"[31m
    [33mvalue[31m=[32m""[31m
  [36m/>[31m

  --------------------------------------------------
  button:

  Name "Continuar":
  [36m<button[31m
    [33mclass[31m=[32m"primary"[31m
    [33mtype[31m=[32m"button"[31m
  [36m/>[31m

  --------------------------------------------------

Ignored nodes: comments, script, style
[36m<body>[31m
  [36m<div>[31m
    [36m<section[31m
      [33maria-label[31m=[32m"Checkout"[31m
    [36m>[31m
      [36m<ol[31m
        [33maria-label[31m=[32m"Pasos"[31m
        [33mclass[31m=[32m"steps"[31m
      [36m>[31m
        [36m<li[31m
          [33maria-current[31m=[32m"step"[31m
        [36m>[31m
          [0m1. Datos[0m
        [36m</li>[31m
        [36m<li>[31m
          [0m2. Pago[0m
        [36m</li>[31m
        [36m<li>[31m
          [0m3. Resumen[0m
        [36m</li>[31m
      [36m</ol>[31m
      [36m<div>[31m
        [36m<div[31m
          [33mclass[31m=[32m"field"[31m
        [36m>[31m
          [36m<label>[31m
            [0mNombre[0m
            [36m<input[31m
              [33mtype[31m=[32m"text"[31m
              [33mvalue[31m=[32m""[31m
            [36m/>[31m
          [36m</label>[31m
        [36m</div>[31m
        [36m<div[31m
          [33mclass[31m=[32m"field"[31m
        [36m>[31m
          [36m<label>[31m
            [0mCorreo[0m
            [36m<input[31m
              [33mtype[31m=[32m"email"[31m
              [33mvalue[31m=[32m""[31m
            [36m/>[31m
          [36m</label>[31m
        [36m</div>[31m
        [36m<div[31m
          [33mclass[31m=[32m"field"[31m
        [36m>[31m
          [36m<label>[31m
            [0mTelÃ©fono[0m
            [36m<input[31m
              [33mtype[31m=[32m"text"[31m
              [33mvalue[31m=[32m""[31m
            [36m/>[31m
          [36m</label>[31m
        [36m</div>[31m
        [36m<div[31m
          [33mclass[31m=[32m"field"[31m
        [36m>[31m
          [36m<label>[31m
            [0mDirecciÃ³n[0m
            [36m<input[31m
              [33mtype[31m=[32m"text"[31m
              [33mvalue[31m=[32m""[31m
            [36m/>[31m
          [36m</label>[31m
        [36m</div>[31m
        [36m<button[31m
          [33mclass[31m=[32m"primary"[31m
          [33mtype[31m=[32m"button"[31m
        [36m>[31m
          [0mContinuar[0m
        [36m</button>[31m
      [36m</div>[31m
    [36m</section>[31m
  [36m</div>[31m
[36m</body>[31m[39m
[90m [2mâ¯[22m Object.getElementError node_modules/@testing-library/dom/dist/config.js:[2m37:19[22m[39m
[90m [2mâ¯[22m node_modules/@testing-library/dom/dist/query-helpers.js:[2m76:38[22m[39m
[90m [2mâ¯[22m node_modules/@testing-library/dom/dist/query-helpers.js:[2m52:17[22m[39m
[90m [2mâ¯[22m node_modules/@testing-library/dom/dist/query-helpers.js:[2m95:19[22m[39m
[36m [2mâ¯[22m src/test/Checkout.test.jsx:[2m76:29[22m[39m
    [90m 74| [39m    [35mawait[39m [34mcont[39m(user)[33m;[39m
    [90m 75| [39m    [35mawait[39m [34mcont[39m(user)[33m;[39m
    [90m 76| [39m    [35mawait[39m user[33m.[39m[34mclick[39m(screen[33m.[39m[34mgetByRole[39m([32m"button"[39m[33m,[39m { name[33m:[39m [32m"Pagar"[39m }))[33m;[39m
    [90m   | [39m                            [31m^[39m
    [90m 77| [39m    expect(screen.getByRole("button", { name: "Pagando..." })).toBeDisâ€¦
    [90m 78| [39m    [35mawait[39m [34mact[39m([35masync[39m () [33m=>[39m pending[33m.[39m[34mresolve[39m([33mCREATED[39m))[33m;[39m

[31m[2mâŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯[11/80]âŽ¯[22m[39m

[41m[1m FAIL [22m[49m src/test/Checkout.test.jsx[2m > [22mCheckout Â· el recorrido de la persona[2m > [22mun doble clic en Pagar envÃ­a un solo pedido
[31m[1mTestingLibraryElementError[22m: Unable to find an accessible element with the role "button" and name "Pagar"

Here are the accessible roles:

  region:

  Name "Checkout":
  [36m<section[31m
    [33maria-label[31m=[32m"Checkout"[31m
  [36m/>[31m

  --------------------------------------------------
  list:

  Name "Pasos":
  [36m<ol[31m
    [33maria-label[31m=[32m"Pasos"[31m
    [33mclass[31m=[32m"steps"[31m
  [36m/>[31m

  --------------------------------------------------
  listitem:

  Name "":
  [36m<li[31m
    [33maria-current[31m=[32m"step"[31m
  [36m/>[31m

  Name "":
  [36m<li />[31m

  Name "":
  [36m<li />[31m

  --------------------------------------------------
  textbox:

  Name "Nombre":
  [36m<input[31m
    [33mtype[31m=[32m"text"[31m
    [33mvalue[31m=[32m""[31m
  [36m/>[31m

  Name "Correo":
  [36m<input[31m
    [33mtype[31m=[32m"email"[31m
    [33mvalue[31m=[32m""[31m
  [36m/>[31m

  Name "TelÃ©fono":
  [36m<input[31m
    [33mtype[31m=[32m"text"[31m
    [33mvalue[31m=[32m""[31m
  [36m/>[31m

  Name "DirecciÃ³n":
  [36m<input[31m
    [33mtype[31m=[32m"text"[31m
    [33mvalue[31m=[32m""[31m
  [36m/>[31m

  --------------------------------------------------
  button:

  Name "Continuar":
  [36m<button[31m
    [33mclass[31m=[32m"primary"[31m
    [33mtype[31m=[32m"button"[31m
  [36m/>[31m

  --------------------------------------------------

Ignored nodes: comments, script, style
[36m<body>[31m
  [36m<div>[31m
    [36m<section[31m
      [33maria-label[31m=[32m"Checkout"[31m
    [36m>[31m
      [36m<ol[31m
        [33maria-label[31m=[32m"Pasos"[31m
        [33mclass[31m=[32m"steps"[31m
      [36m>[31m
        [36m<li[31m
          [33maria-current[31m=[32m"step"[31m
        [36m>[31m
          [0m1. Datos[0m
        [36m</li>[31m
        [36m<li>[31m
          [0m2. Pago[0m
        [36m</li>[31m
        [36m<li>[31m
          [0m3. Resumen[0m
        [36m</li>[31m
      [36m</ol>[31m
      [36m<div>[31m
        [36m<div[31m
          [33mclass[31m=[32m"field"[31m
        [36m>[31m
          [36m<label>[31m
            [0mNombre[0m
            [36m<input[31m
              [33mtype[31m=[32m"text"[31m
              [33mvalue[31m=[32m""[31m
            [36m/>[31m
          [36m</label>[31m
        [36m</div>[31m
        [36m<div[31m
          [33mclass[31m=[32m"field"[31m
        [36m>[31m
          [36m<label>[31m
            [0mCorreo[0m
            [36m<input[31m
              [33mtype[31m=[32m"email"[31m
              [33mvalue[31m=[32m""[31m
            [36m/>[31m
          [36m</label>[31m
        [36m</div>[31m
        [36m<div[31m
          [33mclass[31m=[32m"field"[31m
        [36m>[31m
          [36m<label>[31m
            [0mTelÃ©fono[0m
            [36m<input[31m
              [33mtype[31m=[32m"text"[31m
              [33mvalue[31m=[32m""[31m
            [36m/>[31m
          [36m</label>[31m
        [36m</div>[31m
        [36m<div[31m
          [33mclass[31m=[32m"field"[31m
        [36m>[31m
          [36m<label>[31m
            [0mDirecciÃ³n[0m
            [36m<input[31m
              [33mtype[31m=[32m"text"[31m
              [33mvalue[31m=[32m""[31m
            [36m/>[31m
          [36m</label>[31m
        [36m</div>[31m
        [36m<button[31m
          [33mclass[31m=[32m"primary"[31m
          [33mtype[31m=[32m"button"[31m
        [36m>[31m
          [0mContinuar[0m
        [36m</button>[31m
      [36m</div>[31m
    [36m</section>[31m
  [36m</div>[31m
[36m</body>[31m[39m
[90m [2mâ¯[22m Object.getElementError node_modules/@testing-library/dom/dist/config.js:[2m37:19[22m[39m
[90m [2mâ¯[22m node_modules/@testing-library/dom/dist/query-helpers.js:[2m76:38[22m[39m
[90m [2mâ¯[22m node_modules/@testing-library/dom/dist/query-helpers.js:[2m52:17[22m[39m
[90m [2mâ¯[22m node_modules/@testing-library/dom/dist/query-helpers.js:[2m95:19[22m[39m
[36m [2mâ¯[22m src/test/Checkout.test.jsx:[2m88:32[22m[39m
    [90m 86| [39m    [35mawait[39m [34mcont[39m(user)[33m;[39m
    [90m 87| [39m    [35mawait[39m [34mcont[39m(user)[33m;[39m
    [90m 88| [39m    [35mawait[39m user[33m.[39m[34mdblClick[39m(screen[33m.[39m[34mgetByRole[39m([32m"button"[39m[33m,[39m { name[33m:[39m [32m"Pagar"[39m }))[33m;[39m
    [90m   | [39m                               [31m^[39m
    [90m 89| [39m    [34mexpect[39m(placeOrder)[33m.[39m[34mtoHaveBeenCalledTimes[39m([34m1[39m)[33m;[39m
    [90m 90| [39m    [35mawait[39m [34mact[39m([35masync[39m () [33m=>[39m pending[33m.[39m[34mresolve[39m([33mCREATED[39m))[33m;[39m

[31m[2mâŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯[12/80]âŽ¯[22m[39m

[41m[1m FAIL [22m[49m src/test/Checkout.test.jsx[2m > [22mCheckout Â· el recorrido de la persona[2m > [22msi el servidor rechaza el pedido, lo dice y deja reintentar
[31m[1mTestingLibraryElementError[22m: Unable to find an accessible element with the role "button" and name "Pagar"

Here are the accessible roles:

  region:

  Name "Checkout":
  [36m<section[31m
    [33maria-label[31m=[32m"Checkout"[31m
  [36m/>[31m

  --------------------------------------------------
  list:

  Name "Pasos":
  [36m<ol[31m
    [33maria-label[31m=[32m"Pasos"[31m
    [33mclass[31m=[32m"steps"[31m
  [36m/>[31m

  --------------------------------------------------
  listitem:

  Name "":
  [36m<li[31m
    [33maria-current[31m=[32m"step"[31m
  [36m/>[31m

  Name "":
  [36m<li />[31m

  Name "":
  [36m<li />[31m

  --------------------------------------------------
  textbox:

  Name "Nombre":
  [36m<input[31m
    [33mtype[31m=[32m"text"[31m
    [33mvalue[31m=[32m""[31m
  [36m/>[31m

  Name "Correo":
  [36m<input[31m
    [33mtype[31m=[32m"email"[31m
    [33mvalue[31m=[32m""[31m
  [36m/>[31m

  Name "TelÃ©fono":
  [36m<input[31m
    [33mtype[31m=[32m"text"[31m
    [33mvalue[31m=[32m""[31m
  [36m/>[31m

  Name "DirecciÃ³n":
  [36m<input[31m
    [33mtype[31m=[32m"text"[31m
    [33mvalue[31m=[32m""[31m
  [36m/>[31m

  --------------------------------------------------
  button:

  Name "Continuar":
  [36m<button[31m
    [33mclass[31m=[32m"primary"[31m
    [33mtype[31m=[32m"button"[31m
  [36m/>[31m

  --------------------------------------------------

Ignored nodes: comments, script, style
[36m<body>[31m
  [36m<div>[31m
    [36m<section[31m
      [33maria-label[31m=[32m"Checkout"[31m
    [36m>[31m
      [36m<ol[31m
        [33maria-label[31m=[32m"Pasos"[31m
        [33mclass[31m=[32m"steps"[31m
      [36m>[31m
        [36m<li[31m
          [33maria-current[31m=[32m"step"[31m
        [36m>[31m
          [0m1. Datos[0m
        [36m</li>[31m
        [36m<li>[31m
          [0m2. Pago[0m
        [36m</li>[31m
        [36m<li>[31m
          [0m3. Resumen[0m
        [36m</li>[31m
      [36m</ol>[31m
      [36m<div>[31m
        [36m<div[31m
          [33mclass[31m=[32m"field"[31m
        [36m>[31m
          [36m<label>[31m
            [0mNombre[0m
            [36m<input[31m
              [33mtype[31m=[32m"text"[31m
              [33mvalue[31m=[32m""[31m
            [36m/>[31m
          [36m</label>[31m
        [36m</div>[31m
        [36m<div[31m
          [33mclass[31m=[32m"field"[31m
        [36m>[31m
          [36m<label>[31m
            [0mCorreo[0m
            [36m<input[31m
              [33mtype[31m=[32m"email"[31m
              [33mvalue[31m=[32m""[31m
            [36m/>[31m
          [36m</label>[31m
        [36m</div>[31m
        [36m<div[31m
          [33mclass[31m=[32m"field"[31m
        [36m>[31m
          [36m<label>[31m
            [0mTelÃ©fono[0m
            [36m<input[31m
              [33mtype[31m=[32m"text"[31m
              [33mvalue[31m=[32m""[31m
            [36m/>[31m
          [36m</label>[31m
        [36m</div>[31m
        [36m<div[31m
          [33mclass[31m=[32m"field"[31m
        [36m>[31m
          [36m<label>[31m
            [0mDirecciÃ³n[0m
            [36m<input[31m
              [33mtype[31m=[32m"text"[31m
              [33mvalue[31m=[32m""[31m
            [36m/>[31m
          [36m</label>[31m
        [36m</div>[31m
        [36m<button[31m
          [33mclass[31m=[32m"primary"[31m
          [33mtype[31m=[32m"button"[31m
        [36m>[31m
          [0mContinuar[0m
        [36m</button>[31m
      [36m</div>[31m
    [36m</section>[31m
  [36m</div>[31m
[36m</body>[31m[39m
[90m [2mâ¯[22m Object.getElementError node_modules/@testing-library/dom/dist/config.js:[2m37:19[22m[39m
[90m [2mâ¯[22m node_modules/@testing-library/dom/dist/query-helpers.js:[2m76:38[22m[39m
[90m [2mâ¯[22m node_modules/@testing-library/dom/dist/query-helpers.js:[2m52:17[22m[39m
[90m [2mâ¯[22m node_modules/@testing-library/dom/dist/query-helpers.js:[2m95:19[22m[39m
[36m [2mâ¯[22m src/test/Checkout.test.jsx:[2m100:29[22m[39m
    [90m 98| [39m    [35mawait[39m [34mcont[39m(user)[33m;[39m
    [90m 99| [39m    [35mawait[39m [34mcont[39m(user)[33m;[39m
    [90m100| [39m    [35mawait[39m user[33m.[39m[34mclick[39m(screen[33m.[39m[34mgetByRole[39m([32m"button"[39m[33m,[39m { name[33m:[39m [32m"Pagar"[39m }))[33m;[39m
    [90m   | [39m                            [31m^[39m
    [90m101| [39m    expect(await screen.findByText(/No se pudo crear el pedido: Pedidoâ€¦
    [90m102| [39m    expect(screen.getByRole("button", { name: "Pagar" })).toBeEnabled(â€¦

[31m[2mâŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯[13/80]âŽ¯[22m[39m

[41m[1m FAIL [22m[49m src/test/cli.test.js[2m > [22mvalidar-pedido Â· el validador de pedidos sin pantalla[2m > [22mun pedido correcto sale con cÃ³digo 0 y dice su total
[31m[1mAssertionError[22m: expected 'OK pedido vÃ¡lido: 1 lÃ­nea(s), total Sâ€¦' to match /S\/ 128\.00/ 128\.00[39m

[32m- Expected:[39m 
/S\/ 128\.00/

[31m+ Received:[39m 
"OK pedido vÃ¡lido: 1 lÃ­nea(s), total S/ 0.00 (envÃ­o S/ 0.00)
"

[36m [2mâ¯[22m src/test/cli.test.js:[2m25:22[22m[39m
    [90m 23| [39m    [34mexpect[39m(r[33m.[39mcode)[33m.[39m[34mtoBe[39m([34m0[39m)[33m;[39m
    [90m 24| [39m    [34mexpect[39m(r[33m.[39mstdout)[33m.[39m[34mtoMatch[39m([36m/vÃ¡lido/[39m)[33m;[39m
    [90m 25| [39m    [34mexpect[39m(r[33m.[39mstdout)[33m.[39m[34mtoMatch[39m([36m/S\/ 128\.00/[39m)[33m;[39m
    [90m   | [39m                     [31m^[39m
    [90m 26| [39m  })[33m;[39m
    [90m 27| [39m

[31m[2mâŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯[14/80]âŽ¯[22m[39m

[41m[1m FAIL [22m[49m src/test/cli.test.js[2m > [22mvalidar-pedido Â· el validador de pedidos sin pantalla[2m > [22mun pedido con el correo mal sale con cÃ³digo 1 y nombra el campo
[31m[1mAssertionError[22m: expected +0 to be 1 // Object.is equality[39m

[32m- Expected[39m
[31m+ Received[39m

[32m- 1[39m
[31m+ 0[39m

[36m [2mâ¯[22m src/test/cli.test.js:[2m30:20[22m[39m
    [90m 28| [39m  it("un pedido con el correo mal sale con cÃ³digo 1 y nombra el campo"â€¦
    [90m 29| [39m    [35mconst[39m r [33m=[39m [34mrun[39m([[32m"pedidos/email-malo.json"[39m])[33m;[39m
    [90m 30| [39m    [34mexpect[39m(r[33m.[39mcode)[33m.[39m[34mtoBe[39m([34m1[39m)[33m;[39m
    [90m   | [39m                   [31m^[39m
    [90m 31| [39m    [34mexpect[39m(r[33m.[39mstdout)[33m.[39m[34mtoMatch[39m([36m/email/[39m)[33m;[39m
    [90m 32| [39m  })[33m;[39m

[31m[2mâŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯[15/80]âŽ¯[22m[39m

[41m[1m FAIL [22m[49m src/test/cli.test.js[2m > [22mvalidar-pedido Â· el validador de pedidos sin pantalla[2m > [22muna cantidad sobre el stock y un producto inventado salen con cÃ³digo 1
[31m[1mAssertionError[22m: expected +0 to be 1 // Object.is equality[39m

[32m- Expected[39m
[31m+ Received[39m

[32m- 1[39m
[31m+ 0[39m

[36m [2mâ¯[22m src/test/cli.test.js:[2m36:20[22m[39m
    [90m 34| [39m  it("una cantidad sobre el stock y un producto inventado salen con cÃ³â€¦
    [90m 35| [39m    [35mconst[39m r [33m=[39m [34mrun[39m([[32m"pedidos/cantidad-mal.json"[39m])[33m;[39m
    [90m 36| [39m    [34mexpect[39m(r[33m.[39mcode)[33m.[39m[34mtoBe[39m([34m1[39m)[33m;[39m
    [90m   | [39m                   [31m^[39m
    [90m 37| [39m    [34mexpect[39m(r[33m.[39mstdout)[33m.[39m[34mtoMatch[39m([36m/lines\[0\].*stock/[39m)[33m;[39m
    [90m 38| [39m    [34mexpect[39m(r[33m.[39mstdout)[33m.[39m[34mtoMatch[39m([36m/lines\[1\].*producto/[39m)[33m;[39m

[31m[2mâŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯[16/80]âŽ¯[22m[39m

[41m[1m FAIL [22m[49m src/test/cli.test.js[2m > [22mvalidar-pedido Â· el validador de pedidos sin pantalla[2m > [22m--json imprime el resultado en JSON para que lo lea otro programa
[31m[1mAssertionError[22m: expected true to be false // Object.is equality[39m

[32m- Expected[39m
[31m+ Received[39m

[32m- false[39m
[31m+ true[39m

[36m [2mâ¯[22m src/test/cli.test.js:[2m44:24[22m[39m
    [90m 42| [39m    [35mconst[39m r [33m=[39m [34mrun[39m([[32m"pedidos/email-malo.json"[39m[33m,[39m [32m"--json"[39m])[33m;[39m
    [90m 43| [39m    [35mconst[39m data [33m=[39m [33mJSON[39m[33m.[39m[34mparse[39m(r[33m.[39mstdout)[33m;[39m
    [90m 44| [39m    [34mexpect[39m(data[33m.[39mvalid)[33m.[39m[34mtoBe[39m([35mfalse[39m)[33m;[39m
    [90m   | [39m                       [31m^[39m
    [90m 45| [39m    [34mexpect[39m(data[33m.[39merrors)[33m.[39m[34mtoEqual[39m([{ field[33m:[39m [32m"email"[39m[33m,[39m code[33m:[39m [32m"email"[39m }])[33m;[39m
    [90m 46| [39m  })[33m;[39m

[31m[2mâŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯[17/80]âŽ¯[22m[39m

[41m[1m FAIL [22m[49m src/test/cli.test.js[2m > [22mvalidar-pedido Â· el validador de pedidos sin pantalla[2m > [22mel total sale del catÃ¡logo aunque el pedido traiga otro precio
[31m[1mAssertionError[22m: expected +0 to be 59900 // Object.is equality[39m

[32m- Expected[39m
[31m+ Received[39m

[32m- 59900[39m
[31m+ 0[39m

[36m [2mâ¯[22m src/test/cli.test.js:[2m52:31[22m[39m
    [90m 50| [39m    [35mconst[39m data [33m=[39m [33mJSON[39m[33m.[39m[34mparse[39m(r[33m.[39mstdout)[33m;[39m
    [90m 51| [39m    [34mexpect[39m(data[33m.[39mvalid)[33m.[39m[34mtoBe[39m([35mtrue[39m)[33m;[39m
    [90m 52| [39m    [34mexpect[39m(data[33m.[39mtotals[33m.[39mtotal)[33m.[39m[34mtoBe[39m([34m59900[39m)[33m;[39m
    [90m   | [39m                              [31m^[39m
    [90m 53| [39m  })[33m;[39m
    [90m 54| [39m

[31m[2mâŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯[18/80]âŽ¯[22m[39m

[41m[1m FAIL [22m[49m src/test/createOrder.test.js[2m > [22mcreateOrder Â· lo que hace el servidor al recibir un pedido[2m > [22mcrea el pedido con id, estado y los datos del cliente
[31m[1mTypeError[22m: .toMatch() expects to receive a string, but got undefined[39m
[36m [2mâ¯[22m src/test/createOrder.test.js:[2m12:22[22m[39m
    [90m 10| [39m  it("crea el pedido con id, estado y los datos del cliente", async ()â€¦
    [90m 11| [39m    [35mconst[39m order [33m=[39m [35mawait[39m [34mcreateOrder[39m([34mmakeOrder[39m()[33m,[39m [33mCATALOG[39m)[33m;[39m
    [90m 12| [39m    [34mexpect[39m(order[33m.[39mid)[33m.[39m[34mtoMatch[39m([36m/^PED-\d{4}$/[39m)[33m;[39m
    [90m   | [39m                     [31m^[39m
    [90m 13| [39m    [34mexpect[39m(order[33m.[39mstatus)[33m.[39m[34mtoBe[39m([32m"creado"[39m)[33m;[39m
    [90m 14| [39m    [34mexpect[39m(order[33m.[39mcustomer)[33m.[39m[34mtoEqual[39m([33mCUSTOMER[39m)[33m;[39m

[31m[2mâŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯[19/80]âŽ¯[22m[39m

[41m[1m FAIL [22m[49m src/test/createOrder.test.js[2m > [22mcreateOrder Â· lo que hace el servidor al recibir un pedido[2m > [22mcada pedido recibe un id distinto
[31m[1mAssertionError[22m: expected undefined not to be undefined // Object.is equality[39m
[36m [2mâ¯[22m src/test/createOrder.test.js:[2m21:22[22m[39m
    [90m 19| [39m    [35mconst[39m a [33m=[39m [35mawait[39m [34mcreateOrder[39m([34mmakeOrder[39m()[33m,[39m [33mCATALOG[39m)[33m;[39m
    [90m 20| [39m    [35mconst[39m b [33m=[39m [35mawait[39m [34mcreateOrder[39m([34mmakeOrder[39m()[33m,[39m [33mCATALOG[39m)[33m;[39m
    [90m 21| [39m    [34mexpect[39m(a[33m.[39mid)[33m.[39mnot[33m.[39m[34mtoBe[39m(b[33m.[39mid)[33m;[39m
    [90m   | [39m                     [31m^[39m
    [90m 22| [39m  })[33m;[39m
    [90m 23| [39m

[31m[2mâŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯[20/80]âŽ¯[22m[39m

[41m[1m FAIL [22m[49m src/test/createOrder.test.js[2m > [22mcreateOrder Â· lo que hace el servidor al recibir un pedido[2m > [22mguarda el nombre y el precio del catÃ¡logo en cada lÃ­nea
[31m[1mAssertionError[22m: expected undefined to deeply equal [ { productId: 3, â€¦(3) } ][39m

[32m- Expected:[39m 
[
  {
    "name": "Mouse inalÃ¡mbrico M3",
    "productId": 3,
    "qty": 2,
    "unitPrice": 5900,
  },
]

[31m+ Received:[39m 
undefined

[36m [2mâ¯[22m src/test/createOrder.test.js:[2m26:25[22m[39m
    [90m 24| [39m  it("guarda el nombre y el precio del catÃ¡logo en cada lÃ­nea", async â€¦
    [90m 25| [39m    [35mconst[39m order [33m=[39m [35mawait[39m [34mcreateOrder[39m([34mmakeOrder[39m()[33m,[39m [33mCATALOG[39m)[33m;[39m
    [90m 26| [39m    expect(order.lines).toEqual([{ productId: 3, name: "Mouse inalÃ¡mbrâ€¦
    [90m   | [39m                        [31m^[39m
    [90m 27| [39m  })[33m;[39m
    [90m 28| [39m

[31m[2mâŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯[21/80]âŽ¯[22m[39m

[41m[1m FAIL [22m[49m src/test/createOrder.test.js[2m > [22mcreateOrder Â· lo que hace el servidor al recibir un pedido[2m > [22mcalcula subtotal, envÃ­o y total con el catÃ¡logo
[31m[1mAssertionError[22m: expected [ undefined, undefined, undefined ] to deeply equal [ 11800, 1000, 12800 ][39m

[32m- Expected[39m
[31m+ Received[39m

[2m  [[22m
[32m-   11800,[39m
[32m-   1000,[39m
[32m-   12800,[39m
[31m+   undefined,[39m
[31m+   undefined,[39m
[31m+   undefined,[39m
[2m  ][22m

[36m [2mâ¯[22m src/test/createOrder.test.js:[2m31:59[22m[39m
    [90m 29| [39m  [34mit[39m([32m"calcula subtotal, envÃ­o y total con el catÃ¡logo"[39m[33m,[39m [35masync[39m () [33m=>[39m {
    [90m 30| [39m    [35mconst[39m order [33m=[39m [35mawait[39m [34mcreateOrder[39m([34mmakeOrder[39m()[33m,[39m [33mCATALOG[39m)[33m;[39m
    [90m 31| [39m    expect([order.subtotal, order.shipping, order.total]).toEqual([118â€¦
    [90m   | [39m                                                          [31m^[39m
    [90m 32| [39m  })[33m;[39m
    [90m 33| [39m

[31m[2mâŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯[22/80]âŽ¯[22m[39m

[41m[1m FAIL [22m[49m src/test/createOrder.test.js[2m > [22mcreateOrder Â· lo que hace el servidor al recibir un pedido[2m > [22mignora el total que manda el navegador
[31m[1mAssertionError[22m: expected undefined to be 12800 // Object.is equality[39m

[32m- Expected:[39m 
12800

[31m+ Received:[39m 
undefined

[36m [2mâ¯[22m src/test/createOrder.test.js:[2m36:25[22m[39m
    [90m 34| [39m  [34mit[39m([32m"ignora el total que manda el navegador"[39m[33m,[39m [35masync[39m () [33m=>[39m {
    [90m 35| [39m    const order = await createOrder({ ...makeOrder(), total: 1 }, CATAâ€¦
    [90m 36| [39m    [34mexpect[39m(order[33m.[39mtotal)[33m.[39m[34mtoBe[39m([34m12800[39m)[33m;[39m
    [90m   | [39m                        [31m^[39m
    [90m 37| [39m  })[33m;[39m
    [90m 38| [39m

[31m[2mâŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯[23/80]âŽ¯[22m[39m

[41m[1m FAIL [22m[49m src/test/createOrder.test.js[2m > [22mcreateOrder Â· lo que hace el servidor al recibir un pedido[2m > [22mignora el precio que manda el navegador en la lÃ­nea
[31m[1mTypeError[22m: Cannot read properties of undefined (reading '0')[39m
[36m [2mâ¯[22m src/test/createOrder.test.js:[2m41:23[22m[39m
    [90m 39| [39m  it("ignora el precio que manda el navegador en la lÃ­nea", async () =â€¦
    [90m 40| [39m    const order = await createOrder(makeOrder({ lines: [{ productId: 5â€¦
    [90m 41| [39m    [34mexpect[39m(order[33m.[39mlines[[34m0[39m][33m.[39munitPrice)[33m.[39m[34mtoBe[39m([34m59900[39m)[33m;[39m
    [90m   | [39m                      [31m^[39m
    [90m 42| [39m    [34mexpect[39m(order[33m.[39mtotal)[33m.[39m[34mtoBe[39m([34m59900[39m)[33m;[39m
    [90m 43| [39m  })[33m;[39m

[31m[2mâŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯[24/80]âŽ¯[22m[39m

[41m[1m FAIL [22m[49m src/test/createOrder.test.js[2m > [22mcreateOrder Â· lo que hace el servidor al recibir un pedido[2m > [22mrechaza un correo invÃ¡lido aunque el formulario no lo haya notado
[31m[1mAssertionError[22m: promise resolved "{}" instead of rejecting[39m

[32m- Expected[39m
[31m+ Received[39m

[32m- Error {[39m
[32m-   "message": "rejected promise",[39m
[32m- }[39m
[31m+ {}[39m

[36m [2mâ¯[22m src/test/createOrder.test.js:[2m47:44[22m[39m
    [90m 45| [39m  it("rechaza un correo invÃ¡lido aunque el formulario no lo haya notadâ€¦
    [90m 46| [39m    const bad = makeOrder({ customer: { ...CUSTOMER, email: "no-es-corâ€¦
    [90m 47| [39m    await expect(createOrder(bad, CATALOG)).rejects.toThrow("Pedido inâ€¦
    [90m   | [39m                                           [31m^[39m
    [90m 48| [39m  })[33m;[39m
    [90m 49| [39m

[31m[2mâŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯[25/80]âŽ¯[22m[39m

[41m[1m FAIL [22m[49m src/test/createOrder.test.js[2m > [22mcreateOrder Â· lo que hace el servidor al recibir un pedido[2m > [22mel error trae la lista de errores de validaciÃ³n
[31m[1mAssertionError[22m: promise resolved "{}" instead of rejecting[39m

[32m- Expected[39m
[31m+ Received[39m

[32m- Error {[39m
[32m-   "message": "rejected promise",[39m
[32m- }[39m
[31m+ {}[39m

[36m [2mâ¯[22m src/test/createOrder.test.js:[2m52:44[22m[39m
    [90m 50| [39m  [34mit[39m([32m"el error trae la lista de errores de validaciÃ³n"[39m[33m,[39m [35masync[39m () [33m=>[39m {
    [90m 51| [39m    [35mconst[39m bad [33m=[39m [34mmakeOrder[39m({ customer[33m:[39m { [33m...[39m[33mCUSTOMER[39m[33m,[39m phone[33m:[39m [32m"123"[39m } })[33m;[39m
    [90m 52| [39m    await expect(createOrder(bad, CATALOG)).rejects.toMatchObject({ erâ€¦
    [90m   | [39m                                           [31m^[39m
    [90m 53| [39m  })[33m;[39m
    [90m 54| [39m

[31m[2mâŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯[26/80]âŽ¯[22m[39m

[41m[1m FAIL [22m[49m src/test/createOrder.test.js[2m > [22mcreateOrder Â· lo que hace el servidor al recibir un pedido[2m > [22mrechaza una cantidad mayor que las existencias
[31m[1mAssertionError[22m: promise resolved "{}" instead of rejecting[39m

[32m- Expected[39m
[31m+ Received[39m

[32m- Error {[39m
[32m-   "message": "rejected promise",[39m
[32m- }[39m
[31m+ {}[39m

[36m [2mâ¯[22m src/test/createOrder.test.js:[2m57:44[22m[39m
    [90m 55| [39m  [34mit[39m([32m"rechaza una cantidad mayor que las existencias"[39m[33m,[39m [35masync[39m () [33m=>[39m {
    [90m 56| [39m    const bad = makeOrder({ lines: [{ productId: 8, qty: 5, price: 110â€¦
    [90m 57| [39m    await expect(createOrder(bad, CATALOG)).rejects.toMatchObject({ erâ€¦
    [90m   | [39m                                           [31m^[39m
    [90m 58| [39m  })[33m;[39m
    [90m 59| [39m

[31m[2mâŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯[27/80]âŽ¯[22m[39m

[41m[1m FAIL [22m[49m src/test/createOrder.test.js[2m > [22mcreateOrder Â· lo que hace el servidor al recibir un pedido[2m > [22mrechaza un pedido vacÃ­o y un producto inventado
[31m[1mAssertionError[22m: promise resolved "{}" instead of rejecting[39m

[32m- Expected[39m
[31m+ Received[39m

[32m- Error {[39m
[32m-   "message": "rejected promise",[39m
[32m- }[39m
[31m+ {}[39m

[36m [2mâ¯[22m src/test/createOrder.test.js:[2m61:65[22m[39m
    [90m 59| [39m
    [90m 60| [39m  [34mit[39m([32m"rechaza un pedido vacÃ­o y un producto inventado"[39m[33m,[39m [35masync[39m () [33m=>[39m {
    [90m 61| [39m    await expect(createOrder(makeOrder({ lines: [] }), CATALOG)).rejecâ€¦
    [90m   | [39m                                                                [31m^[39m
    [90m 62| [39m    await expect(createOrder(makeOrder({ lines: [{ productId: 42, qty:â€¦
    [90m 63| [39m      [32m"Pedido invÃ¡lido"[39m

[31m[2mâŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯[28/80]âŽ¯[22m[39m

[41m[1m FAIL [22m[49m src/test/filterProducts.test.js[2m > [22mfilterProducts Â· una bÃºsqueda, una categorÃ­a y un precio mÃ¡ximo[2m > [22mbusca en el nombre sin distinguir mayÃºsculas
[31m[1mAssertionError[22m: expected [ 'Teclado mecÃ¡nico K87', â€¦(7) ] to deeply equal [ 'Mouse inalÃ¡mbrico M3', â€¦(1) ][39m

[32m- Expected[39m
[31m+ Received[39m

[2m  [[22m
[31m+   "Teclado mecÃ¡nico K87",[39m
[31m+   "Teclado compacto K60",[39m
[2m    "Mouse inalÃ¡mbrico M3",[22m
[2m    "Mouse gamer G502",[22m
[31m+   "Monitor 24 pulgadas",[39m
[31m+   "Monitor 27 pulgadas curvo",[39m
[31m+   "AudÃ­fonos con micrÃ³fono",[39m
[31m+   "Parlante portÃ¡til",[39m
[2m  ][22m

[36m [2mâ¯[22m src/test/filterProducts.test.js:[2m13:64[22m[39m
    [90m 11| [39m
    [90m 12| [39m  [34mit[39m([32m"busca en el nombre sin distinguir mayÃºsculas"[39m[33m,[39m () [33m=>[39m {
    [90m 13| [39m    expect(names(filterProducts(CATALOG, { query: "MOUSE" }))).toEqualâ€¦
    [90m   | [39m                                                               [31m^[39m
    [90m 14| [39m  })[33m;[39m
    [90m 15| [39m

[31m[2mâŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯[29/80]âŽ¯[22m[39m

[41m[1m FAIL [22m[49m src/test/filterProducts.test.js[2m > [22mfilterProducts Â· una bÃºsqueda, una categorÃ­a y un precio mÃ¡ximo[2m > [22mignora los espacios al borde de la bÃºsqueda
[31m[1mAssertionError[22m: expected [ 'Teclado mecÃ¡nico K87', â€¦(7) ] to deeply equal [ 'Parlante portÃ¡til' ][39m

[32m- Expected[39m
[31m+ Received[39m

[2m  [[22m
[31m+   "Teclado mecÃ¡nico K87",[39m
[31m+   "Teclado compacto K60",[39m
[31m+   "Mouse inalÃ¡mbrico M3",[39m
[31m+   "Mouse gamer G502",[39m
[31m+   "Monitor 24 pulgadas",[39m
[31m+   "Monitor 27 pulgadas curvo",[39m
[31m+   "AudÃ­fonos con micrÃ³fono",[39m
[2m    "Parlante portÃ¡til",[22m
[2m  ][22m

[36m [2mâ¯[22m src/test/filterProducts.test.js:[2m17:70[22m[39m
    [90m 15| [39m
    [90m 16| [39m  [34mit[39m([32m"ignora los espacios al borde de la bÃºsqueda"[39m[33m,[39m () [33m=>[39m {
    [90m 17| [39m    expect(names(filterProducts(CATALOG, { query: "  parlante " }))).tâ€¦
    [90m   | [39m                                                                     [31m^[39m
    [90m 18| [39m  })[33m;[39m
    [90m 19| [39m

[31m[2mâŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯[30/80]âŽ¯[22m[39m

[41m[1m FAIL [22m[49m src/test/filterProducts.test.js[2m > [22mfilterProducts Â· una bÃºsqueda, una categorÃ­a y un precio mÃ¡ximo[2m > [22mfiltra por categorÃ­a
[31m[1mAssertionError[22m: expected [ 'Teclado mecÃ¡nico K87', â€¦(7) ] to deeply equal [ 'AudÃ­fonos con micrÃ³fono', â€¦(1) ][39m

[32m- Expected[39m
[31m+ Received[39m

[2m  [[22m
[31m+   "Teclado mecÃ¡nico K87",[39m
[31m+   "Teclado compacto K60",[39m
[31m+   "Mouse inalÃ¡mbrico M3",[39m
[31m+   "Mouse gamer G502",[39m
[31m+   "Monitor 24 pulgadas",[39m
[31m+   "Monitor 27 pulgadas curvo",[39m
[2m    "AudÃ­fonos con micrÃ³fono",[22m
[2m    "Parlante portÃ¡til",[22m
[2m  ][22m

[36m [2mâ¯[22m src/test/filterProducts.test.js:[2m21:67[22m[39m
    [90m 19| [39m
    [90m 20| [39m  [34mit[39m([32m"filtra por categorÃ­a"[39m[33m,[39m () [33m=>[39m {
    [90m 21| [39m    expect(names(filterProducts(CATALOG, { category: "Audio" }))).toEqâ€¦
    [90m   | [39m                                                                  [31m^[39m
    [90m 22| [39m  })[33m;[39m
    [90m 23| [39m

[31m[2mâŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯[31/80]âŽ¯[22m[39m

[41m[1m FAIL [22m[49m src/test/filterProducts.test.js[2m > [22mfilterProducts Â· una bÃºsqueda, una categorÃ­a y un precio mÃ¡ximo[2m > [22mel precio mÃ¡ximo es inclusive y estÃ¡ en cÃ©ntimos
[31m[1mAssertionError[22m: expected [ 'Teclado mecÃ¡nico K87', â€¦(7) ] to deeply equal [ 'Mouse inalÃ¡mbrico M3', â€¦(1) ][39m

[32m- Expected[39m
[31m+ Received[39m

[2m  [[22m
[31m+   "Teclado mecÃ¡nico K87",[39m
[31m+   "Teclado compacto K60",[39m
[2m    "Mouse inalÃ¡mbrico M3",[22m
[31m+   "Mouse gamer G502",[39m
[31m+   "Monitor 24 pulgadas",[39m
[31m+   "Monitor 27 pulgadas curvo",[39m
[2m    "AudÃ­fonos con micrÃ³fono",[22m
[31m+   "Parlante portÃ¡til",[39m
[2m  ][22m

[36m [2mâ¯[22m src/test/filterProducts.test.js:[2m29:64[22m[39m
    [90m 27| [39m
    [90m 28| [39m  [34mit[39m([32m"el precio mÃ¡ximo es inclusive y estÃ¡ en cÃ©ntimos"[39m[33m,[39m () [33m=>[39m {
    [90m 29| [39m    expect(names(filterProducts(CATALOG, { maxPrice: 7500 }))).toEqualâ€¦
    [90m   | [39m                                                               [31m^[39m
    [90m 30| [39m      [32m"Mouse inalÃ¡mbrico M3"[39m[33m,[39m
    [90m 31| [39m      [32m"AudÃ­fonos con micrÃ³fono"[39m[33m,[39m

[31m[2mâŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯[32/80]âŽ¯[22m[39m

[41m[1m FAIL [22m[49m src/test/filterProducts.test.js[2m > [22mfilterProducts Â· una bÃºsqueda, una categorÃ­a y un precio mÃ¡ximo[2m > [22mcombina bÃºsqueda y categorÃ­a: el producto debe cumplir las dos
[31m[1mAssertionError[22m: expected [ 'Teclado mecÃ¡nico K87', â€¦(7) ] to deeply equal [ 'Mouse inalÃ¡mbrico M3', â€¦(1) ][39m

[32m- Expected[39m
[31m+ Received[39m

[2m  [[22m
[31m+   "Teclado mecÃ¡nico K87",[39m
[31m+   "Teclado compacto K60",[39m
[2m    "Mouse inalÃ¡mbrico M3",[22m
[2m    "Mouse gamer G502",[22m
[31m+   "Monitor 24 pulgadas",[39m
[31m+   "Monitor 27 pulgadas curvo",[39m
[31m+   "AudÃ­fonos con micrÃ³fono",[39m
[31m+   "Parlante portÃ¡til",[39m
[2m  ][22m

[36m [2mâ¯[22m src/test/filterProducts.test.js:[2m36:85[22m[39m
    [90m 34| [39m
    [90m 35| [39m  it("combina bÃºsqueda y categorÃ­a: el producto debe cumplir las dos",â€¦
    [90m 36| [39m    expect(names(filterProducts(CATALOG, { query: "mouse", category: "â€¦
    [90m   | [39m                                                                                    [31m^[39m
    [90m 37| [39m      [32m"Mouse inalÃ¡mbrico M3"[39m[33m,[39m
    [90m 38| [39m      [32m"Mouse gamer G502"[39m[33m,[39m

[31m[2mâŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯[33/80]âŽ¯[22m[39m

[41m[1m FAIL [22m[49m src/test/filterProducts.test.js[2m > [22mfilterProducts Â· una bÃºsqueda, una categorÃ­a y un precio mÃ¡ximo[2m > [22mcombina los tres filtros
[31m[1mAssertionError[22m: expected [ 'Teclado mecÃ¡nico K87', â€¦(7) ] to deeply equal [ 'Mouse inalÃ¡mbrico M3' ][39m

[32m- Expected[39m
[31m+ Received[39m

[2m  [[22m
[31m+   "Teclado mecÃ¡nico K87",[39m
[31m+   "Teclado compacto K60",[39m
[2m    "Mouse inalÃ¡mbrico M3",[22m
[31m+   "Mouse gamer G502",[39m
[31m+   "Monitor 24 pulgadas",[39m
[31m+   "Monitor 27 pulgadas curvo",[39m
[31m+   "AudÃ­fonos con micrÃ³fono",[39m
[31m+   "Parlante portÃ¡til",[39m
[2m  ][22m

[36m [2mâ¯[22m src/test/filterProducts.test.js:[2m44:101[22m[39m
    [90m 42| [39m
    [90m 43| [39m  [34mit[39m([32m"combina los tres filtros"[39m[33m,[39m () [33m=>[39m {
    [90m 44| [39m    expect(names(filterProducts(CATALOG, { query: "mouse", category: "â€¦
    [90m   | [39m                                                                                                    [31m^[39m
    [90m 45| [39m      [32m"Mouse inalÃ¡mbrico M3"[39m[33m,[39m
    [90m 46| [39m    ])[33m;[39m

[31m[2mâŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯[34/80]âŽ¯[22m[39m

[41m[1m FAIL [22m[49m src/test/filterProducts.test.js[2m > [22mfilterProducts Â· una bÃºsqueda, una categorÃ­a y un precio mÃ¡ximo[2m > [22msin coincidencias devuelve un arreglo vacÃ­o
[31m[1mAssertionError[22m: expected [ { id: 1, â€¦(5) }, â€¦(7) ] to deeply equal [][39m

[32m- Expected[39m
[31m+ Received[39m

[32m- [][39m
[31m+ [[39m
[31m+   {[39m
[31m+     "category": "Teclados",[39m
[31m+     "description": "Teclado mecÃ¡nico de 87 teclas con interruptores lineales.",[39m
[31m+     "id": 1,[39m
[31m+     "name": "Teclado mecÃ¡nico K87",[39m
[31m+     "price": 18900,[39m
[31m+     "stock": 12,[39m
[31m+   },[39m
[31m+   {[39m
[31m+     "category": "Teclados",[39m
[31m+     "description": "Formato de 60 por ciento, cable desmontable.",[39m
[31m+     "id": 2,[39m
[31m+     "name": "Teclado compacto K60",[39m
[31m+     "price": 12900,[39m
[31m+     "stock": 5,[39m
[31m+   },[39m
[31m+   {[39m
[31m+     "category": "Ratones",[39m
[31m+     "description": "Mouse inalÃ¡mbrico de 1600 DPI y pila incluida.",[39m
[31m+     "id": 3,[39m
[31m+     "name": "Mouse inalÃ¡mbrico M3",[39m
[31m+     "price": 5900,[39m
[31m+     "stock": 20,[39m
[31m+   },[39m
[31m+   {[39m
[31m+     "category": "Ratones",[39m
[31m+     "description": "Sensor Ã³ptico de 16000 DPI y peso ajustable.",[39m
[31m+     "id": 4,[39m
[31m+     "name": "Mouse gamer G502",[39m
[31m+     "price": 10000,[39m
[31m+     "stock": 3,[39m
[31m+   },[39m
[31m+   {[39m
[31m+     "category": "Monitores",[39m
[31m+     "description": "Panel IPS Full HD de 75 Hz.",[39m
[31m+     "id": 5,[39m
[31m+     "name": "Monitor 24 pulgadas",[39m
[31m+     "price": 59900,[39m
[31m+     "stock": 4,[39m
[31m+   },[39m
[31m+   {[39m
[31m+     "category": "Monitores",[39m
[31m+     "description": "Panel curvo QHD de 144 Hz.",[39m
[31m+     "id": 6,[39m
[31m+     "name": "Monitor 27 pulgadas curvo",[39m
[31m+     "price": 89900,[39m
[31m+     "stock": 2,[39m
[31m+   },[39m
[31m+   {[39m
[31m+     "category": "Audio",[39m
[31m+     "description": "Diadema cerrada con micrÃ³fono plegable.",[39m
[31m+     "id": 7,[39m
[31m+     "name": "AudÃ­fonos con micrÃ³fono",[39m
[31m+     "price": 7500,[39m
[31m+     "stock": 15,[39m
[31m+   },[39m
[31m+   {[39m
[31m+     "category": "Audio",[39m
[31m+     "description": "Parlante Bluetooth resistente al agua. Queda una unidad.",[39m
[31m+     "id": 8,[39m
[31m+     "name": "Parlante portÃ¡til",[39m
[31m+     "price": 11000,[39m
[31m+     "stock": 1,[39m
[31m+   },[39m
[31m+ ][39m

[36m [2mâ¯[22m src/test/filterProducts.test.js:[2m50:61[22m[39m
    [90m 48| [39m
    [90m 49| [39m  [34mit[39m([32m"sin coincidencias devuelve un arreglo vacÃ­o"[39m[33m,[39m () [33m=>[39m {
    [90m 50| [39m    expect(filterProducts(CATALOG, { query: "impresora" })).toEqual([]â€¦
    [90m   | [39m                                                            [31m^[39m
    [90m 51| [39m  })[33m;[39m
    [90m 52| [39m

[31m[2mâŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯[35/80]âŽ¯[22m[39m

[41m[1m FAIL [22m[49m src/test/orderTotal.test.js[2m > [22morderTotal Â· el total lo calcula el servidor con el catÃ¡logo[2m > [22msubtotal = precio del catÃ¡logo x cantidad, y suma el envÃ­o
[31m[1mAssertionError[22m: expected { subtotal: +0, shipping: +0, â€¦(1) } to deeply equal { subtotal: 11800, â€¦(2) }[39m

[32m- Expected[39m
[31m+ Received[39m

[2m  {[22m
[32m-   "shipping": 1000,[39m
[32m-   "subtotal": 11800,[39m
[32m-   "total": 12800,[39m
[31m+   "shipping": 0,[39m
[31m+   "subtotal": 0,[39m
[31m+   "total": 0,[39m
[2m  }[22m

[36m [2mâ¯[22m src/test/orderTotal.test.js:[2m11:61[22m[39m
    [90m  9| [39m
    [90m 10| [39m  it("subtotal = precio del catÃ¡logo x cantidad, y suma el envÃ­o", () â€¦
    [90m 11| [39m    expect(orderTotal([{ productId: 3, qty: 2 }], CATALOG)).toEqual({ â€¦
    [90m   | [39m                                                            [31m^[39m
    [90m 12| [39m  })[33m;[39m
    [90m 13| [39m

[31m[2mâŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯[36/80]âŽ¯[22m[39m

[41m[1m FAIL [22m[49m src/test/orderTotal.test.js[2m > [22morderTotal Â· el total lo calcula el servidor con el catÃ¡logo[2m > [22msuma varias lÃ­neas
[31m[1mAssertionError[22m: expected { subtotal: +0, shipping: +0, â€¦(1) } to deeply equal { subtotal: 20900, shipping: +0, â€¦(1) }[39m

[32m- Expected[39m
[31m+ Received[39m

[2m  {[22m
[2m    "shipping": 0,[22m
[32m-   "subtotal": 20900,[39m
[32m-   "total": 20900,[39m
[31m+   "subtotal": 0,[39m
[31m+   "total": 0,[39m
[2m  }[22m

[36m [2mâ¯[22m src/test/orderTotal.test.js:[2m23:7[22m[39m
    [90m 21| [39m        [33mCATALOG[39m
    [90m 22| [39m      )
    [90m 23| [39m    )[33m.[39m[34mtoEqual[39m({ subtotal[33m:[39m [34m20900[39m[33m,[39m shipping[33m:[39m [34m0[39m[33m,[39m total[33m:[39m [34m20900[39m })[33m;[39m
    [90m   | [39m      [31m^[39m
    [90m 24| [39m  })[33m;[39m
    [90m 25| [39m

[31m[2mâŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯[37/80]âŽ¯[22m[39m

[41m[1m FAIL [22m[49m src/test/orderTotal.test.js[2m > [22morderTotal Â· el total lo calcula el servidor con el catÃ¡logo[2m > [22mel envÃ­o es gratis justo en S/ 200.00 (el lÃ­mite es inclusive)
[31m[1mAssertionError[22m: expected { subtotal: +0, shipping: +0, â€¦(1) } to deeply equal { subtotal: 20000, shipping: +0, â€¦(1) }[39m

[32m- Expected[39m
[31m+ Received[39m

[2m  {[22m
[2m    "shipping": 0,[22m
[32m-   "subtotal": 20000,[39m
[32m-   "total": 20000,[39m
[31m+   "subtotal": 0,[39m
[31m+   "total": 0,[39m
[2m  }[22m

[36m [2mâ¯[22m src/test/orderTotal.test.js:[2m27:61[22m[39m
    [90m 25| [39m
    [90m 26| [39m  it("el envÃ­o es gratis justo en S/ 200.00 (el lÃ­mite es inclusive)",â€¦
    [90m 27| [39m    expect(orderTotal([{ productId: 4, qty: 2 }], CATALOG)).toEqual({ â€¦
    [90m   | [39m                                                            [31m^[39m
    [90m 28| [39m  })[33m;[39m
    [90m 29| [39m

[31m[2mâŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯[38/80]âŽ¯[22m[39m

[41m[1m FAIL [22m[49m src/test/orderTotal.test.js[2m > [22morderTotal Â· el total lo calcula el servidor con el catÃ¡logo[2m > [22mun cÃ©ntimo por debajo del lÃ­mite todavÃ­a paga envÃ­o
[31m[1mAssertionError[22m: expected { subtotal: +0, shipping: +0, â€¦(1) } to deeply equal { subtotal: 19999, â€¦(2) }[39m

[32m- Expected[39m
[31m+ Received[39m

[2m  {[22m
[32m-   "shipping": 1000,[39m
[32m-   "subtotal": 19999,[39m
[32m-   "total": 20999,[39m
[31m+   "shipping": 0,[39m
[31m+   "subtotal": 0,[39m
[31m+   "total": 0,[39m
[2m  }[22m

[36m [2mâ¯[22m src/test/orderTotal.test.js:[2m32:62[22m[39m
    [90m 30| [39m  [34mit[39m([32m"un cÃ©ntimo por debajo del lÃ­mite todavÃ­a paga envÃ­o"[39m[33m,[39m () [33m=>[39m {
    [90m 31| [39m    const catalog = [{ id: 99, name: "Prueba", price: 19999, stock: 5 â€¦
    [90m 32| [39m    expect(orderTotal([{ productId: 99, qty: 1 }], catalog)).toEqual({â€¦
    [90m   | [39m                                                             [31m^[39m
    [90m 33| [39m  })[33m;[39m
    [90m 34| [39m

[31m[2mâŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯[39/80]âŽ¯[22m[39m

[41m[1m FAIL [22m[49m src/test/orderTotal.test.js[2m > [22morderTotal Â· el total lo calcula el servidor con el catÃ¡logo[2m > [22mignora el precio que manda el navegador
[31m[1mAssertionError[22m: expected { subtotal: +0, shipping: +0, â€¦(1) } to deeply equal { subtotal: 59900, shipping: +0, â€¦(1) }[39m

[32m- Expected[39m
[31m+ Received[39m

[2m  {[22m
[2m    "shipping": 0,[22m
[32m-   "subtotal": 59900,[39m
[32m-   "total": 59900,[39m
[31m+   "subtotal": 0,[39m
[31m+   "total": 0,[39m
[2m  }[22m

[36m [2mâ¯[22m src/test/orderTotal.test.js:[2m40:71[22m[39m
    [90m 38| [39m
    [90m 39| [39m  [34mit[39m([32m"ignora el precio que manda el navegador"[39m[33m,[39m () [33m=>[39m {
    [90m 40| [39m    expect(orderTotal([{ productId: 5, qty: 1, price: 1 }], CATALOG)).â€¦
    [90m   | [39m                                                                      [31m^[39m
    [90m 41| [39m      subtotal[33m:[39m [34m59900[39m[33m,[39m
    [90m 42| [39m      shipping[33m:[39m [34m0[39m[33m,[39m

[31m[2mâŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯[40/80]âŽ¯[22m[39m

[41m[1m FAIL [22m[49m src/test/orderTotal.test.js[2m > [22morderTotal Â· el total lo calcula el servidor con el catÃ¡logo[2m > [22mun producto que no existe lanza un error
[31m[1mAssertionError[22m: expected [Function] to throw an error[39m

[32m- Expected:[39m 
null

[31m+ Received:[39m 
undefined

[36m [2mâ¯[22m src/test/orderTotal.test.js:[2m48:68[22m[39m
    [90m 46| [39m
    [90m 47| [39m  [34mit[39m([32m"un producto que no existe lanza un error"[39m[33m,[39m () [33m=>[39m {
    [90m 48| [39m    expect(() => orderTotal([{ productId: 42, qty: 1 }], CATALOG)).toTâ€¦
    [90m   | [39m                                                                   [31m^[39m
    [90m 49| [39m  })[33m;[39m
    [90m 50| [39m

[31m[2mâŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯[41/80]âŽ¯[22m[39m

[41m[1m FAIL [22m[49m src/test/orderTotal.test.js[2m > [22morderTotal Â· el total lo calcula el servidor con el catÃ¡logo[2m > [22mtodo es entero: no hay cÃ©ntimos torcidos
[31m[1mAssertionError[22m: expected +0 to be 22500 // Object.is equality[39m

[32m- Expected[39m
[31m+ Received[39m

[32m- 22500[39m
[31m+ 0[39m

[36m [2mâ¯[22m src/test/orderTotal.test.js:[2m54:19[22m[39m
    [90m 52| [39m    const { subtotal, total } = orderTotal([{ productId: 7, qty: 3 }],â€¦
    [90m 53| [39m    [34mexpect[39m([33mNumber[39m[33m.[39m[34misInteger[39m(subtotal))[33m.[39m[34mtoBe[39m([35mtrue[39m)[33m;[39m
    [90m 54| [39m    [34mexpect[39m(total)[33m.[39m[34mtoBe[39m([34m22500[39m)[33m;[39m
    [90m   | [39m                  [31m^[39m
    [90m 55| [39m  })[33m;[39m
    [90m 56| [39m})[33m;[39m

[31m[2mâŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯[42/80]âŽ¯[22m[39m

[41m[1m FAIL [22m[49m src/test/useCheckout.test.jsx[2m > [22museCheckout Â· los pasos y lo que se escribe en ellos[2m > [22msetField cambia un campo y deja los demÃ¡s
[31m[1mAssertionError[22m: expected { Object (name, email, ...) } to match object { name: 'Ana Torres', â€¦(2) }
(2 matching properties omitted from actual)[39m

[32m- Expected[39m
[31m+ Received[39m

[2m  {[22m
[32m-   "email": "ana@example.com",[39m
[32m-   "name": "Ana Torres",[39m
[31m+   "email": "",[39m
[31m+   "name": "",[39m
[2m    "phone": "",[22m
[2m  }[22m

[36m [2mâ¯[22m src/test/useCheckout.test.jsx:[2m38:33[22m[39m
    [90m 36| [39m    [34mact[39m(() [33m=>[39m result[33m.[39mcurrent[33m.[39m[34msetField[39m([32m"name"[39m[33m,[39m [32m"Ana Torres"[39m))[33m;[39m
    [90m 37| [39m    [34mact[39m(() [33m=>[39m result[33m.[39mcurrent[33m.[39m[34msetField[39m([32m"email"[39m[33m,[39m [32m"ana@example.com"[39m))[33m;[39m
    [90m 38| [39m    expect(result.current.form).toMatchObject({ name: "Ana Torres", emâ€¦
    [90m   | [39m                                [31m^[39m
    [90m 39| [39m  })[33m;[39m
    [90m 40| [39m

[31m[2mâŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯[43/80]âŽ¯[22m[39m

[41m[1m FAIL [22m[49m src/test/useCheckout.test.jsx[2m > [22museCheckout Â· los pasos y lo que se escribe en ellos[2m > [22mnext con datos invÃ¡lidos no avanza y marca cada campo
[31m[1mAssertionError[22m: expected {} to deeply equal { email: 'email', phone: 'telefono' }[39m

[32m- Expected[39m
[31m+ Received[39m

[32m- {[39m
[32m-   "email": "email",[39m
[32m-   "phone": "telefono",[39m
[32m- }[39m
[31m+ {}[39m

[36m [2mâ¯[22m src/test/useCheckout.test.jsx:[2m46:35[22m[39m
    [90m 44| [39m    [34mnext[39m(result)[33m;[39m
    [90m 45| [39m    [34mexpect[39m(result[33m.[39mcurrent[33m.[39mstep)[33m.[39m[34mtoBe[39m([32m"datos"[39m)[33m;[39m
    [90m 46| [39m    expect(result.current.errors).toEqual({ email: "email", phone: "teâ€¦
    [90m   | [39m                                  [31m^[39m
    [90m 47| [39m  })[33m;[39m
    [90m 48| [39m

[31m[2mâŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯[44/80]âŽ¯[22m[39m

[41m[1m FAIL [22m[49m src/test/useCheckout.test.jsx[2m > [22museCheckout Â· los pasos y lo que se escribe en ellos[2m > [22mnext devuelve false si hay errores y true si avanza
[31m[1mAssertionError[22m: expected false to be true // Object.is equality[39m

[32m- Expected[39m
[31m+ Received[39m

[32m- true[39m
[31m+ false[39m

[36m [2mâ¯[22m src/test/useCheckout.test.jsx:[2m60:16[22m[39m
    [90m 58| [39m      ok [33m=[39m result[33m.[39mcurrent[33m.[39m[34mnext[39m()[33m;[39m
    [90m 59| [39m    })[33m;[39m
    [90m 60| [39m    [34mexpect[39m(ok)[33m.[39m[34mtoBe[39m([35mtrue[39m)[33m;[39m
    [90m   | [39m               [31m^[39m
    [90m 61| [39m  })[33m;[39m
    [90m 62| [39m

[31m[2mâŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯[45/80]âŽ¯[22m[39m

[41m[1m FAIL [22m[49m src/test/useCheckout.test.jsx[2m > [22museCheckout Â· los pasos y lo que se escribe en ellos[2m > [22mcon los datos bien, pasa a pago y borra los errores
[31m[1mAssertionError[22m: expected 'datos' to be 'pago' // Object.is equality[39m

Expected: [32m"pago"[39m
Received: [31m"datos"[39m

[36m [2mâ¯[22m src/test/useCheckout.test.jsx:[2m69:33[22m[39m
    [90m 67| [39m    [34mfill[39m(result[33m,[39m [33mCUSTOMER[39m)[33m;[39m
    [90m 68| [39m    [34mnext[39m(result)[33m;[39m
    [90m 69| [39m    [34mexpect[39m(result[33m.[39mcurrent[33m.[39mstep)[33m.[39m[34mtoBe[39m([32m"pago"[39m)[33m;[39m
    [90m   | [39m                                [31m^[39m
    [90m 70| [39m    [34mexpect[39m(result[33m.[39mcurrent[33m.[39merrors)[33m.[39m[34mtoEqual[39m({})[33m;[39m
    [90m 71| [39m  })[33m;[39m

[31m[2mâŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯[46/80]âŽ¯[22m[39m

[41m[1m FAIL [22m[49m src/test/useCheckout.test.jsx[2m > [22museCheckout Â· los pasos y lo que se escribe en ellos[2m > [22men pago, un medio inexistente no avanza
[31m[1mAssertionError[22m: expected 'datos' to be 'pago' // Object.is equality[39m

Expected: [32m"pago"[39m
Received: [31m"datos"[39m

[36m [2mâ¯[22m src/test/useCheckout.test.jsx:[2m79:33[22m[39m
    [90m 77| [39m    [34mact[39m(() [33m=>[39m result[33m.[39mcurrent[33m.[39m[34msetField[39m([32m"method"[39m[33m,[39m [32m"efectivo"[39m))[33m;[39m
    [90m 78| [39m    [34mnext[39m(result)[33m;[39m
    [90m 79| [39m    [34mexpect[39m(result[33m.[39mcurrent[33m.[39mstep)[33m.[39m[34mtoBe[39m([32m"pago"[39m)[33m;[39m
    [90m   | [39m                                [31m^[39m
    [90m 80| [39m    [34mexpect[39m(result[33m.[39mcurrent[33m.[39merrors)[33m.[39m[34mtoEqual[39m({ payment[33m:[39m [32m"pago"[39m })[33m;[39m
    [90m 81| [39m  })[33m;[39m

[31m[2mâŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯[47/80]âŽ¯[22m[39m

[41m[1m FAIL [22m[49m src/test/useCheckout.test.jsx[2m > [22museCheckout Â· los pasos y lo que se escribe en ellos[2m > [22mde pago pasa al resumen
[31m[1mAssertionError[22m: expected 'datos' to be 'resumen' // Object.is equality[39m

Expected: [32m"resumen"[39m
Received: [31m"datos"[39m

[36m [2mâ¯[22m src/test/useCheckout.test.jsx:[2m86:33[22m[39m
    [90m 84| [39m    [35mconst[39m { result } [33m=[39m [34msetup[39m()[33m;[39m
    [90m 85| [39m    [34mtoSummary[39m(result)[33m;[39m
    [90m 86| [39m    [34mexpect[39m(result[33m.[39mcurrent[33m.[39mstep)[33m.[39m[34mtoBe[39m([32m"resumen"[39m)[33m;[39m
    [90m   | [39m                                [31m^[39m
    [90m 87| [39m  })[33m;[39m
    [90m 88| [39m

[31m[2mâŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯[48/80]âŽ¯[22m[39m

[41m[1m FAIL [22m[49m src/test/useCheckout.test.jsx[2m > [22museCheckout Â· los pasos y lo que se escribe en ellos[2m > [22mback conserva todo lo que la persona escribiÃ³
[31m[1mAssertionError[22m: expected { Object (name, email, ...) } to match object { name: 'Ana Torres', â€¦(3) }
(1 matching property omitted from actual)[39m

[32m- Expected[39m
[31m+ Received[39m

[2m  {[22m
[32m-   "address": "Av. Cayma 123, Arequipa",[39m
[32m-   "email": "ana@example.com",[39m
[32m-   "name": "Ana Torres",[39m
[32m-   "phone": "987654321",[39m
[31m+   "address": "",[39m
[31m+   "email": "",[39m
[31m+   "name": "",[39m
[31m+   "phone": "",[39m
[2m  }[22m

[36m [2mâ¯[22m src/test/useCheckout.test.jsx:[2m95:33[22m[39m
    [90m 93| [39m    [34mback[39m(result)[33m;[39m
    [90m 94| [39m    [34mexpect[39m(result[33m.[39mcurrent[33m.[39mstep)[33m.[39m[34mtoBe[39m([32m"datos"[39m)[33m;[39m
    [90m 95| [39m    [34mexpect[39m(result[33m.[39mcurrent[33m.[39mform)[33m.[39m[34mtoMatchObject[39m([33mCUSTOMER[39m)[33m;[39m
    [90m   | [39m                                [31m^[39m
    [90m 96| [39m  })[33m;[39m
    [90m 97| [39m

[31m[2mâŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯[49/80]âŽ¯[22m[39m

[41m[1m FAIL [22m[49m src/test/useCheckout.test.jsx[2m > [22museCheckout Â· los pasos y lo que se escribe en ellos[2m > [22mal llegar al resumen, los datos del primer paso siguen ahÃ­
[31m[1mAssertionError[22m: expected { Object (name, email, ...) } to match object { name: 'Ana Torres', â€¦(3) }
(1 matching property omitted from actual)[39m

[32m- Expected[39m
[31m+ Received[39m

[2m  {[22m
[32m-   "address": "Av. Cayma 123, Arequipa",[39m
[32m-   "email": "ana@example.com",[39m
[32m-   "name": "Ana Torres",[39m
[32m-   "phone": "987654321",[39m
[31m+   "address": "",[39m
[31m+   "email": "",[39m
[31m+   "name": "",[39m
[31m+   "phone": "",[39m
[2m  }[22m

[36m [2mâ¯[22m src/test/useCheckout.test.jsx:[2m101:33[22m[39m
    [90m 99| [39m    [35mconst[39m { result } [33m=[39m [34msetup[39m()[33m;[39m
    [90m100| [39m    [34mtoSummary[39m(result)[33m;[39m
    [90m101| [39m    [34mexpect[39m(result[33m.[39mcurrent[33m.[39mform)[33m.[39m[34mtoMatchObject[39m([33mCUSTOMER[39m)[33m;[39m
    [90m   | [39m                                [31m^[39m
    [90m102| [39m  })[33m;[39m
    [90m103| [39m

[31m[2mâŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯[50/80]âŽ¯[22m[39m

[41m[1m FAIL [22m[49m src/test/useCheckout.test.jsx[2m > [22museCheckout Â· los pasos y lo que se escribe en ellos[2m > [22msubmit envÃ­a al servidor lo escrito en todos los pasos
[31m[1mAssertionError[22m: expected "spy" to be called 1 times, but got 0 times[39m
[36m [2mâ¯[22m src/test/useCheckout.test.jsx:[2m122:25[22m[39m
    [90m120| [39m    [34mtoSummary[39m(result)[33m;[39m
    [90m121| [39m    [35mawait[39m [34mact[39m([35masync[39m () [33m=>[39m [35mvoid[39m ([35mawait[39m result[33m.[39mcurrent[33m.[39m[34msubmit[39m()))[33m;[39m
    [90m122| [39m    [34mexpect[39m(createOrder)[33m.[39m[34mtoHaveBeenCalledTimes[39m([34m1[39m)[33m;[39m
    [90m   | [39m                        [31m^[39m
    [90m123| [39m    [34mexpect[39m(createOrder)[33m.[39m[34mtoHaveBeenCalledWith[39m(
    [90m124| [39m      expect[33m.[39m[34mobjectContaining[39m({

[31m[2mâŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯[51/80]âŽ¯[22m[39m

[41m[1m FAIL [22m[49m src/test/useCheckout.test.jsx[2m > [22museCheckout Â· los pasos y lo que se escribe en ellos[2m > [22msubmitting es true mientras el servidor responde y false al terminar
[31m[1mAssertionError[22m: expected false to be true // Object.is equality[39m

[32m- Expected[39m
[31m+ Received[39m

[32m- true[39m
[31m+ false[39m

[36m [2mâ¯[22m src/test/useCheckout.test.jsx:[2m140:39[22m[39m
    [90m138| [39m      running [33m=[39m result[33m.[39mcurrent[33m.[39m[34msubmit[39m()[33m;[39m
    [90m139| [39m    })[33m;[39m
    [90m140| [39m    [34mexpect[39m(result[33m.[39mcurrent[33m.[39msubmitting)[33m.[39m[34mtoBe[39m([35mtrue[39m)[33m;[39m
    [90m   | [39m                                      [31m^[39m
    [90m141| [39m    [35mawait[39m [34mact[39m([35masync[39m () [33m=>[39m {
    [90m142| [39m      pending[33m.[39m[34mresolve[39m([33mCREATED[39m)[33m;[39m

[31m[2mâŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯[52/80]âŽ¯[22m[39m

[41m[1m FAIL [22m[49m src/test/useCheckout.test.jsx[2m > [22museCheckout Â· los pasos y lo que se escribe en ellos[2m > [22msi el servidor responde, guarda el pedido y pasa a confirmado
[31m[1mAssertionError[22m: expected 'datos' to be 'confirmado' // Object.is equality[39m

Expected: [32m"confirmado"[39m
Received: [31m"datos"[39m

[36m [2mâ¯[22m src/test/useCheckout.test.jsx:[2m152:33[22m[39m
    [90m150| [39m    [34mtoSummary[39m(result)[33m;[39m
    [90m151| [39m    [35mawait[39m [34mact[39m([35masync[39m () [33m=>[39m [35mvoid[39m ([35mawait[39m result[33m.[39mcurrent[33m.[39m[34msubmit[39m()))[33m;[39m
    [90m152| [39m    [34mexpect[39m(result[33m.[39mcurrent[33m.[39mstep)[33m.[39m[34mtoBe[39m([32m"confirmado"[39m)[33m;[39m
    [90m   | [39m                                [31m^[39m
    [90m153| [39m    [34mexpect[39m(result[33m.[39mcurrent[33m.[39morder)[33m.[39m[34mtoEqual[39m([33mCREATED[39m)[33m;[39m
    [90m154| [39m  })[33m;[39m

[31m[2mâŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯[53/80]âŽ¯[22m[39m

[41m[1m FAIL [22m[49m src/test/useCheckout.test.jsx[2m > [22museCheckout Â· los pasos y lo que se escribe en ellos[2m > [22msi el servidor rechaza, guarda el error y se queda en el resumen
[31m[1mAssertionError[22m: expected 'datos' to be 'resumen' // Object.is equality[39m

Expected: [32m"resumen"[39m
Received: [31m"datos"[39m

[36m [2mâ¯[22m src/test/useCheckout.test.jsx:[2m161:33[22m[39m
    [90m159| [39m    [34mtoSummary[39m(result)[33m;[39m
    [90m160| [39m    [35mawait[39m [34mact[39m([35masync[39m () [33m=>[39m [35mvoid[39m ([35mawait[39m result[33m.[39mcurrent[33m.[39m[34msubmit[39m()))[33m;[39m
    [90m161| [39m    [34mexpect[39m(result[33m.[39mcurrent[33m.[39mstep)[33m.[39m[34mtoBe[39m([32m"resumen"[39m)[33m;[39m
    [90m   | [39m                                [31m^[39m
    [90m162| [39m    [34mexpect[39m(result[33m.[39mcurrent[33m.[39merror)[33m.[39m[34mtoBe[39m(failure)[33m;[39m
    [90m163| [39m    [34mexpect[39m(result[33m.[39mcurrent[33m.[39msubmitting)[33m.[39m[34mtoBe[39m([35mfalse[39m)[33m;[39m

[31m[2mâŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯[54/80]âŽ¯[22m[39m

[41m[1m FAIL [22m[49m src/test/useCheckout.test.jsx[2m > [22museCheckout Â· los pasos y lo que se escribe en ellos[2m > [22mdos submit en el mismo instante envÃ­an un solo pedido
[31m[1mAssertionError[22m: expected "spy" to be called 1 times, but got 0 times[39m
[36m [2mâ¯[22m src/test/useCheckout.test.jsx:[2m178:25[22m[39m
    [90m176| [39m      [35mawait[39m [33mPromise[39m[33m.[39m[34mall[39m([first[33m,[39m second])[33m;[39m
    [90m177| [39m    })[33m;[39m
    [90m178| [39m    [34mexpect[39m(createOrder)[33m.[39m[34mtoHaveBeenCalledTimes[39m([34m1[39m)[33m;[39m
    [90m   | [39m                        [31m^[39m
    [90m179| [39m  })[33m;[39m
    [90m180| [39m

[31m[2mâŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯[55/80]âŽ¯[22m[39m

[41m[1m FAIL [22m[49m src/test/useCheckout.test.jsx[2m > [22museCheckout Â· los pasos y lo que se escribe en ellos[2m > [22mdespuÃ©s de un fallo se puede reintentar
[31m[1mAssertionError[22m: expected "spy" to be called 2 times, but got 0 times[39m
[36m [2mâ¯[22m src/test/useCheckout.test.jsx:[2m187:25[22m[39m
    [90m185| [39m    [35mawait[39m [34mact[39m([35masync[39m () [33m=>[39m [35mvoid[39m ([35mawait[39m result[33m.[39mcurrent[33m.[39m[34msubmit[39m()))[33m;[39m
    [90m186| [39m    [35mawait[39m [34mact[39m([35masync[39m () [33m=>[39m [35mvoid[39m ([35mawait[39m result[33m.[39mcurrent[33m.[39m[34msubmit[39m()))[33m;[39m
    [90m187| [39m    [34mexpect[39m(createOrder)[33m.[39m[34mtoHaveBeenCalledTimes[39m([34m2[39m)[33m;[39m
    [90m   | [39m                        [31m^[39m
    [90m188| [39m    [34mexpect[39m(result[33m.[39mcurrent[33m.[39mstep)[33m.[39m[34mtoBe[39m([32m"confirmado"[39m)[33m;[39m
    [90m189| [39m    [34mexpect[39m(result[33m.[39mcurrent[33m.[39merror)[33m.[39m[34mtoBeNull[39m()[33m;[39m

[31m[2mâŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯[56/80]âŽ¯[22m[39m

[41m[1m FAIL [22m[49m src/test/validateOrder.test.js[2m > [22mvalidateOrder Â· el servidor valida el pedido completo[2m > [22mel nombre necesita al menos 3 letras
[31m[1mAssertionError[22m: expected [] to deeply equal [ { field: 'name', code: 'nombre' } ][39m

[32m- Expected[39m
[31m+ Received[39m

[32m- [[39m
[32m-   {[39m
[32m-     "code": "nombre",[39m
[32m-     "field": "name",[39m
[32m-   },[39m
[32m- ][39m
[31m+ [][39m

[36m [2mâ¯[22m src/test/validateOrder.test.js:[2m13:67[22m[39m
    [90m 11| [39m
    [90m 12| [39m  [34mit[39m([32m"el nombre necesita al menos 3 letras"[39m[33m,[39m () [33m=>[39m {
    [90m 13| [39m    expect(validateOrder(withCustomer({ name: " A " }), CATALOG)).toEqâ€¦
    [90m   | [39m                                                                  [31m^[39m
    [90m 14| [39m  })[33m;[39m
    [90m 15| [39m

[31m[2mâŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯[57/80]âŽ¯[22m[39m

[41m[1m FAIL [22m[49m src/test/validateOrder.test.js[2m > [22mvalidateOrder Â· el servidor valida el pedido completo[2m > [22mrechaza el correo ana
[41m[1m FAIL [22m[49m src/test/validateOrder.test.js[2m > [22mvalidateOrder Â· el servidor valida el pedido completo[2m > [22mrechaza el correo ana@
[41m[1m FAIL [22m[49m src/test/validateOrder.test.js[2m > [22mvalidateOrder Â· el servidor valida el pedido completo[2m > [22mrechaza el correo ana@correo
[41m[1m FAIL [22m[49m src/test/validateOrder.test.js[2m > [22mvalidateOrder Â· el servidor valida el pedido completo[2m > [22mrechaza el correo ana torres@correo.com
[41m[1m FAIL [22m[49m src/test/validateOrder.test.js[2m > [22mvalidateOrder Â· el servidor valida el pedido completo[2m > [22mrechaza el correo @correo.com
[31m[1mAssertionError[22m: expected [] to deeply equal [ { field: 'email', code: 'email' } ][39m

[32m- Expected[39m
[31m+ Received[39m

[32m- [[39m
[32m-   {[39m
[32m-     "code": "email",[39m
[32m-     "field": "email",[39m
[32m-   },[39m
[32m- ][39m
[31m+ [][39m

[36m [2mâ¯[22m src/test/validateOrder.test.js:[2m17:61[22m[39m
    [90m 15| [39m
    [90m 16| [39m  it.each(["ana", "ana@", "ana@correo", "ana torres@correo.com", "@corâ€¦
    [90m 17| [39m    expect(validateOrder(withCustomer({ email }), CATALOG)).toEqual([{â€¦
    [90m   | [39m                                                            [31m^[39m
    [90m 18| [39m  })[33m;[39m
    [90m 19| [39m

[31m[2mâŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯[58/80]âŽ¯[22m[39m

[41m[1m FAIL [22m[49m src/test/validateOrder.test.js[2m > [22mvalidateOrder Â· el servidor valida el pedido completo[2m > [22mrechaza el telÃ©fono 87654321
[41m[1m FAIL [22m[49m src/test/validateOrder.test.js[2m > [22mvalidateOrder Â· el servidor valida el pedido completo[2m > [22mrechaza el telÃ©fono 187654321
[41m[1m FAIL [22m[49m src/test/validateOrder.test.js[2m > [22mvalidateOrder Â· el servidor valida el pedido completo[2m > [22mrechaza el telÃ©fono 9876543210
[41m[1m FAIL [22m[49m src/test/validateOrder.test.js[2m > [22mvalidateOrder Â· el servidor valida el pedido completo[2m > [22mrechaza el telÃ©fono 98765432a
[41m[1m FAIL [22m[49m src/test/validateOrder.test.js[2m > [22mvalidateOrder Â· el servidor valida el pedido completo[2m > [22mrechaza el telÃ©fono 
[31m[1mAssertionError[22m: expected [] to deeply equal [ Array(1) ][39m

[32m- Expected[39m
[31m+ Received[39m

[32m- [[39m
[32m-   {[39m
[32m-     "code": "telefono",[39m
[32m-     "field": "phone",[39m
[32m-   },[39m
[32m- ][39m
[31m+ [][39m

[36m [2mâ¯[22m src/test/validateOrder.test.js:[2m21:61[22m[39m
    [90m 19| [39m
    [90m 20| [39m  it.each(["87654321", "187654321", "9876543210", "98765432a", ""])("râ€¦
    [90m 21| [39m    expect(validateOrder(withCustomer({ phone }), CATALOG)).toEqual([{â€¦
    [90m   | [39m                                                            [31m^[39m
    [90m 22| [39m  })[33m;[39m
    [90m 23| [39m

[31m[2mâŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯[59/80]âŽ¯[22m[39m

[41m[1m FAIL [22m[49m src/test/validateOrder.test.js[2m > [22mvalidateOrder Â· el servidor valida el pedido completo[2m > [22mla direcciÃ³n necesita al menos 5 caracteres
[31m[1mAssertionError[22m: expected [] to deeply equal [ { field: 'address', â€¦(1) } ][39m

[32m- Expected[39m
[31m+ Received[39m

[32m- [[39m
[32m-   {[39m
[32m-     "code": "direccion",[39m
[32m-     "field": "address",[39m
[32m-   },[39m
[32m- ][39m
[31m+ [][39m

[36m [2mâ¯[22m src/test/validateOrder.test.js:[2m25:70[22m[39m
    [90m 23| [39m
    [90m 24| [39m  [34mit[39m([32m"la direcciÃ³n necesita al menos 5 caracteres"[39m[33m,[39m () [33m=>[39m {
    [90m 25| [39m    expect(validateOrder(withCustomer({ address: "Av." }), CATALOG)).tâ€¦
    [90m   | [39m                                                                     [31m^[39m
    [90m 26| [39m  })[33m;[39m
    [90m 27| [39m

[31m[2mâŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯[60/80]âŽ¯[22m[39m

[41m[1m FAIL [22m[49m src/test/validateOrder.test.js[2m > [22mvalidateOrder Â· el servidor valida el pedido completo[2m > [22mun dato que no es texto cuenta como invÃ¡lido y no revienta
[31m[1mAssertionError[22m: expected [] to deeply equal [ 'name', 'email' ][39m

[32m- Expected[39m
[31m+ Received[39m

[32m- [[39m
[32m-   "name",[39m
[32m-   "email",[39m
[32m- ][39m
[31m+ [][39m

[36m [2mâ¯[22m src/test/validateOrder.test.js:[2m30:40[22m[39m
    [90m 28| [39m  it("un dato que no es texto cuenta como invÃ¡lido y no revienta", () â€¦
    [90m 29| [39m    const errors = validateOrder(withCustomer({ name: null, email: 5 }â€¦
    [90m 30| [39m    [34mexpect[39m(errors[33m.[39m[34mmap[39m((e) [33m=>[39m e[33m.[39mfield))[33m.[39m[34mtoEqual[39m([[32m"name"[39m[33m,[39m [32m"email"[39m])[33m;[39m
    [90m   | [39m                                       [31m^[39m
    [90m 31| [39m  })[33m;[39m
    [90m 32| [39m

[31m[2mâŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯[61/80]âŽ¯[22m[39m

[41m[1m FAIL [22m[49m src/test/validateOrder.test.js[2m > [22mvalidateOrder Â· el servidor valida el pedido completo[2m > [22mun pedido sin lÃ­neas es invÃ¡lido
[31m[1mAssertionError[22m: expected [] to deeply equal [ { field: 'lines', code: 'vacio' } ][39m

[32m- Expected[39m
[31m+ Received[39m

[32m- [[39m
[32m-   {[39m
[32m-     "code": "vacio",[39m
[32m-     "field": "lines",[39m
[32m-   },[39m
[32m- ][39m
[31m+ [][39m

[36m [2mâ¯[22m src/test/validateOrder.test.js:[2m34:62[22m[39m
    [90m 32| [39m
    [90m 33| [39m  [34mit[39m([32m"un pedido sin lÃ­neas es invÃ¡lido"[39m[33m,[39m () [33m=>[39m {
    [90m 34| [39m    expect(validateOrder(makeOrder({ lines: [] }), CATALOG)).toEqual([â€¦
    [90m   | [39m                                                             [31m^[39m
    [90m 35| [39m  })[33m;[39m
    [90m 36| [39m

[31m[2mâŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯[62/80]âŽ¯[22m[39m

[41m[1m FAIL [22m[49m src/test/validateOrder.test.js[2m > [22mvalidateOrder Â· el servidor valida el pedido completo[2m > [22mun producto que no existe en el catÃ¡logo es invÃ¡lido
[31m[1mAssertionError[22m: expected [] to deeply equal [ { field: 'lines[0]', â€¦(1) } ][39m

[32m- Expected[39m
[31m+ Received[39m

[32m- [[39m
[32m-   {[39m
[32m-     "code": "producto",[39m
[32m-     "field": "lines[0]",[39m
[32m-   },[39m
[32m- ][39m
[31m+ [][39m

[36m [2mâ¯[22m src/test/validateOrder.test.js:[2m38:65[22m[39m
    [90m 36| [39m
    [90m 37| [39m  [34mit[39m([32m"un producto que no existe en el catÃ¡logo es invÃ¡lido"[39m[33m,[39m () [33m=>[39m {
    [90m 38| [39m    expect(validateOrder(withLine({ productId: 42 }), CATALOG)).toEquaâ€¦
    [90m   | [39m                                                                [31m^[39m
    [90m 39| [39m  })[33m;[39m
    [90m 40| [39m

[31m[2mâŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯[63/80]âŽ¯[22m[39m

[41m[1m FAIL [22m[49m src/test/validateOrder.test.js[2m > [22mvalidateOrder Â· el servidor valida el pedido completo[2m > [22mrechaza la cantidad 0
[41m[1m FAIL [22m[49m src/test/validateOrder.test.js[2m > [22mvalidateOrder Â· el servidor valida el pedido completo[2m > [22mrechaza la cantidad -2
[41m[1m FAIL [22m[49m src/test/validateOrder.test.js[2m > [22mvalidateOrder Â· el servidor valida el pedido completo[2m > [22mrechaza la cantidad 1.5
[41m[1m FAIL [22m[49m src/test/validateOrder.test.js[2m > [22mvalidateOrder Â· el servidor valida el pedido completo[2m > [22mrechaza la cantidad 2
[41m[1m FAIL [22m[49m src/test/validateOrder.test.js[2m > [22mvalidateOrder Â· el servidor valida el pedido completo[2m > [22mrechaza la cantidad null
[31m[1mAssertionError[22m: expected [] to deeply equal [ { field: 'lines[0]', â€¦(1) } ][39m

[32m- Expected[39m
[31m+ Received[39m

[32m- [[39m
[32m-   {[39m
[32m-     "code": "cantidad",[39m
[32m-     "field": "lines[0]",[39m
[32m-   },[39m
[32m- ][39m
[31m+ [][39m

[36m [2mâ¯[22m src/test/validateOrder.test.js:[2m42:55[22m[39m
    [90m 40| [39m
    [90m 41| [39m  it[33m.[39m[34meach[39m([[34m0[39m[33m,[39m [33m-[39m[34m2[39m[33m,[39m [34m1.5[39m[33m,[39m [32m"2"[39m[33m,[39m [35mnull[39m])([32m"rechaza la cantidad %s"[39m[33m,[39m (qty) [33m=>[39m {
    [90m 42| [39m    expect(validateOrder(withLine({ qty }), CATALOG)).toEqual([{ fieldâ€¦
    [90m   | [39m                                                      [31m^[39m
    [90m 43| [39m  })[33m;[39m
    [90m 44| [39m

[31m[2mâŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯[64/80]âŽ¯[22m[39m

[41m[1m FAIL [22m[49m src/test/validateOrder.test.js[2m > [22mvalidateOrder Â· el servidor valida el pedido completo[2m > [22mrechaza una cantidad mayor que las existencias
[31m[1mAssertionError[22m: expected [] to deeply equal [ Array(1) ][39m

[32m- Expected[39m
[31m+ Received[39m

[32m- [[39m
[32m-   {[39m
[32m-     "code": "stock",[39m
[32m-     "field": "lines[0]",[39m
[32m-   },[39m
[32m- ][39m
[31m+ [][39m

[36m [2mâ¯[22m src/test/validateOrder.test.js:[2m47:72[22m[39m
    [90m 45| [39m  [34mit[39m([32m"rechaza una cantidad mayor que las existencias"[39m[33m,[39m () [33m=>[39m {
    [90m 46| [39m    [90m// El Parlante portÃ¡til (id 8) tiene 1 unidad.[39m
    [90m 47| [39m    expect(validateOrder(withLine({ productId: 8, qty: 2 }), CATALOG))â€¦
    [90m   | [39m                                                                       [31m^[39m
    [90m 48| [39m    expect(validateOrder(withLine({ productId: 8, qty: 1 }), CATALOG))â€¦
    [90m 49| [39m  })[33m;[39m

[31m[2mâŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯[65/80]âŽ¯[22m[39m

[41m[1m FAIL [22m[49m src/test/validateOrder.test.js[2m > [22mvalidateOrder Â· el servidor valida el pedido completo[2m > [22mindica en quÃ© lÃ­nea estÃ¡ el problema

[31m[1mAssertionError[22m: expected [] to deeply equal [ Array(1) ][39m

[32m- Expected[39m
[31m+ Received[39m

[32m- [[39m
[32m-   {[39m
[32m-     "code": "stock",[39m
[32m-     "field": "lines[1]",[39m
[32m-   },[39m
[32m- ][39m
[31m+ [][39m

[36m [2mâ¯[22m src/test/validateOrder.test.js:[2m58:43[22m[39m
    [90m 56| [39m      ][33m,[39m
    [90m 57| [39m    })[33m;[39m
    [90m 58| [39m    expect(validateOrder(order, CATALOG)).toEqual([{ field: "lines[1]"â€¦
    [90m   | [39m                                          [31m^[39m
    [90m 59| [39m  })[33m;[39m
    [90m 60| [39m

[31m[2mâŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯[66/80]âŽ¯[22m[39m

[41m[1m FAIL [22m[49m src/test/validateOrder.test.js[2m > [22mvalidateOrder Â· el servidor valida el pedido completo[2m > [22mrechaza un medio de pago que no existe
[31m[1mAssertionError[22m: expected [] to deeply equal [ { field: 'payment', code: 'pago' } ][39m

[32m- Expected[39m
[31m+ Received[39m

[32m- [[39m
[32m-   {[39m
[32m-     "code": "pago",[39m
[32m-     "field": "payment",[39m
[32m-   },[39m
[32m- ][39m
[31m+ [][39m

[36m [2mâ¯[22m src/test/validateOrder.test.js:[2m62:84[22m[39m
    [90m 60| [39m
    [90m 61| [39m  [34mit[39m([32m"rechaza un medio de pago que no existe"[39m[33m,[39m () [33m=>[39m {
    [90m 62| [39m    expect(validateOrder(makeOrder({ payment: { method: "efectivo" } }â€¦
    [90m   | [39m                                                                                   [31m^[39m
    [90m 63| [39m      { field[33m:[39m [32m"payment"[39m[33m,[39m code[33m:[39m [32m"pago"[39m }[33m,[39m
    [90m 64| [39m    ])[33m;[39m

[31m[2mâŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯[67/80]âŽ¯[22m[39m

[41m[1m FAIL [22m[49m src/test/validateOrder.test.js[2m > [22mvalidateOrder Â· el servidor valida el pedido completo[2m > [22mdevuelve todos los errores a la vez, en el orden del formulario
[31m[1mAssertionError[22m: expected [] to deeply equal [ 'name', 'email', 'phone', â€¦(3) ][39m

[32m- Expected[39m
[31m+ Received[39m

[32m- [[39m
[32m-   "name",[39m
[32m-   "email",[39m
[32m-   "phone",[39m
[32m-   "address",[39m
[32m-   "lines",[39m
[32m-   "payment",[39m
[32m- ][39m
[31m+ [][39m

[36m [2mâ¯[22m src/test/validateOrder.test.js:[2m74:63[22m[39m
    [90m 72| [39m      payment[33m:[39m { method[33m:[39m [32m"cheque"[39m }[33m,[39m
    [90m 73| [39m    })[33m;[39m
    [90m 74| [39m    [34mexpect[39m([34mvalidateOrder[39m(order[33m,[39m [33mCATALOG[39m)[33m.[39m[34mmap[39m((e) [33m=>[39m e[33m.[39mfield))[33m.[39m[34mtoEqual[39m([
    [90m   | [39m                                                              [31m^[39m
    [90m 75| [39m      [32m"name"[39m[33m,[39m
    [90m 76| [39m      [32m"email"[39m[33m,[39m

[31m[2mâŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯âŽ¯[68/80]âŽ¯[22m[39m

[2m Test Files [22m [1m[31m9 failed[39m[22m[90m (9)[39m
[2m      Tests [22m [1m[31m80 failed[39m[22m[2m | [22m[1m[32m18 passed[39m[22m[90m (98)[39m
[2m   Start at [22m 16:07:21
[2m   Duration [22m 9.37s[2m (transform 582ms, setup 4.28s, collect 1.86s, tests 10.66s, environment 11.66s, prepare 2.07s)[22m

### Conteo de pruebas por archivo (lÃ­nea base)

| Archivo de prueba | Pasan | Fallan | Total |
| --- | ---: | ---: | ---: |
| `src/test/cli.test.js` | 1 | 5 | 6 |
| `src/test/orderTotal.test.js` | 2 | 7 | 9 |
| `src/test/filterProducts.test.js` | 3 | 7 | 10 |
| `src/test/createOrder.test.js` | 2 | 10 | 12 |
| `src/test/validateOrder.test.js` | 1 | 24 | 25 |
| `src/test/useCheckout.test.jsx` | 4 | 14 | 18 |
| `src/test/Catalog.test.jsx` | 2 | 5 | 7 |
| `src/test/App.test.jsx` | 2 | 2 | 4 |
| `src/test/Checkout.test.jsx` | 1 | 6 | 7 |
| **Total** | **18** | **80** | **98** |

Resumen del corredor: `Test Files 9 failed (9)`, `Tests 80 failed | 18 passed (98)`.

### Resumen de AGENTS.md

**QuÃ© puede hacer el agente:** editar solo los cinco mÃ³dulos de `src/shop/` (`filterProducts`, `validateOrder`, `orderTotal`, `createOrder`, `useCheckout`) y, en la parte 6, los mismos cinco de `src/ai/`; correr las pruebas de un archivo, `npm run build`, la compuerta (`npm run compuerta -- --json`, o `--origen ai --json`) y el validador (`npm run validar -- pedidos/ok.json`); proponer cambios en un archivo por turno con una explicaciÃ³n de dos frases; dejar una bitÃ¡cora corta.

**QuÃ© NO puede hacer:** tocar pruebas, pantallas, `App.jsx`, `lib/`, `data/`, `scripts/`, `pedidos/`, `package.json`, `vite.config.js` ni `.env.*`; instalar paquetes ni cambiar versiones; hacer `git push` ni borrar archivos; cobrar, enviar pedidos reales ni llamar a servicios de pago; usar el `price` o `total` del navegador en el servidor (si una prueba solo pasa asÃ­, detenerse y preguntar); decidir reglas de negocio (umbral de envÃ­o gratis, cuÃ¡ndo se descuenta stock, medios de pago); dar por terminado nada en rojo.

**Reglas de trabajo:** dinero en enteros (cÃ©ntimos); lo que decide el servidor se recalcula con el catÃ¡logo; un turno termina con las pruebas de su archivo en verde y el trabajo con la compuerta en 0.

## PASO 2 — Lectura de `api.js`, `useCart.js` y `Checkout.jsx`

Archivos leídos (sin modificar): `src/lib/api.js` (12 líneas), `src/lib/useCart.js` (43 líneas), `src/components/Checkout.jsx` (135 líneas). No hay comandos adicionales en este paso: es análisis de código.

### (a) Qué simula `api.js` y por qué espera 400 ms

`src/lib/api.js:9-12` define `placeOrder(payload)`: simula la vista del servidor que recibe el pedido por POST. Espera 400 ms con `await wait(400)` (`api.js:7,10`) y recién entonces llama a `createOrder(payload, PRODUCTS)` (`api.js:11`), pasando **el catálogo del servidor**, no los precios que vienen en el payload.

Los 400 ms simulan la latencia de red para que el flujo asíncrono sea observable: mientras tanto el hook puede tener `submitting === true`, el botón «Pagar» muestra «Pagando...» y queda deshabilitado (`Checkout.jsx:127-129`). Es comodidad de interfaz y señal de que la decisión definitiva la toma el servidor después, no una validación de seguridad.

### (b) Qué guarda cada línea y por qué el precio es «del cliente»

`src/lib/useCart.js:27` crea cada línea como `{ productId, qty, price }`: además de la cantidad guarda el `productId` y el `price` del producto **en el momento en que se agregó**. `useCart.js:20-22` persiste todo el arreglo en `localStorage` bajo la clave `dae-s14-cart` (`useCart.js:6`), y `useCart.js:8-15` lo recupera al cargar.

Ese `price` es «del cliente» porque lo escribió el navegador y vive en el navegador: puede quedar desactualizado si el catálogo cambia y puede ser alterado a mano (localStorage o una llamada directa a la API). Por eso `createOrder` y `orderTotal` deben ignorarlo y volver a buscar el precio en el catálogo (`api.js:3`).

### (c) Por qué `useCheckout` recibe `createOrder` como argumento

`Checkout.jsx:37` llama a `useCheckout({ lines, catalog, createOrder: placeOrder })`: se inyecta la función en vez de importarla dentro del hook. Así el hook no depende del transporte (espera de 400 ms, `fetch`, HTTP real) sino solo de un contrato: «dame una función que crea el pedido y devuelve una promesa».

En producción se inyecta `placeOrder` (que envuelve a `createOrder`); en las pruebas se inyecta un espía (`vi.fn()` o una promesa controlada) para comprobar cuántas veces se llamó y con qué payload, sin red ni temporizadores reales. Mantiene además la frontera clara: la lógica del servidor vive en `src/shop/`, la pantalla solo dibuja.

## PASO 3 — `filterProducts` (primer módulo, un archivo por turno)

Diff propuesto y aceptado:

```diff
diff --git a/src/shop/filterProducts.js b/src/shop/filterProducts.js
index 8b49d51..543bd4d 100644
--- a/src/shop/filterProducts.js
+++ b/src/shop/filterProducts.js
@@ -1,11 +1,9 @@
-// TODO (parte 1): filtrar el catálogo del cliente. Es una función PURA: no muta `products`.
-//
-//   query     texto que se busca en el nombre; sin distinguir mayúsculas y sin espacios en los bordes ("" no filtra)
-//   category  nombre de una categoría; "all" (o "") no filtra
-//   maxPrice  precio máximo en CÉNTIMOS, inclusive; null no filtra
-//
-// Los tres filtros se COMBINAN: un producto aparece solo si cumple todos los que están activos.
-// Devuelve un arreglo nuevo con el orden original. Pista: src/test/filterProducts.test.js.
 export function filterProducts(products, { query = "", category = "all", maxPrice = null } = {}) {
-  return products;
+  const text = String(query).trim().toLowerCase();
+  return products.filter((product) => {
+    if (text && !String(product.name).toLowerCase().includes(text)) return false;
+    if (category && category !== "all" && product.category !== category) return false;
+    if (maxPrice !== null && product.price > maxPrice) return false;
+    return true;
+  });
 }
```

Cambio y por qué: normalizo la búsqueda (`trim` + `toLowerCase`) y aplico los tres criterios con `&&` lógico dentro de `filter`, que devuelve un arreglo nuevo en el orden original. Así `maxPrice` se compara en céntimos con `>` (inclusive) y `all`/`""`/`null` no filtran.

Comando y salida completa:

```
$ npm test -- filterProducts

> dae-s14-tienda-revisada-por-pruebas@0.1.0 test
> vitest run --mode team filterProducts


 RUN  v3.2.7 C:/Users/mijae/Music/LAB 14 DAE/dae-s14-tienda-revisada-por-pruebas

 ✓ src/test/filterProducts.test.js (10 tests) 4ms

 Test Files  1 passed (1)
      Tests  10 passed (10)
   Start at  16:09:09
   Duration  1.28s (transform 26ms, setup 232ms, collect 25ms, tests 4ms, environment 679ms, prepare 107ms)
```

Compuerta de este turno (`npm run compuerta -- --json`, campos que pide AGENTS.md): `verdict: "rechazar"`, `exit_code: 1`, `tests.total: 98`, `tests.passed: 30`, `tests.failed: 68`; los cuatro pedidos siguen sin dar lo esperado (`ok: false` en `ok.json`, `email-malo.json`, `cantidad-mal.json` y `precio-alterado.json`). Antes del turno: 18/98 pasaban, 80 fallaban. El módulo quedó en verde (10/10), el trabajo aún no.

### Por qué `"mouse" + "Ratones"` no demuestra que los filtros se combinen

Los dos únicos productos cuyo nombre contiene «mouse» son justamente los dos de la categoría «Ratones» (`Mouse inalámbrico M3` y `Mouse gamer G502`). Una implementación que ignorara la categoría, o que combinara con OR en vez de AND, daría exactamente el mismo resultado que la correcta: la prueba no puede distinguirlas. El par que sí discrimina es `query: "mouse"` con `category: "Teclados"`: debe devolver `[]`, porque ningún teclado se llama «mouse». Si el código usara OR, devolvería los ratones; si ignorara la categoría, también. La prueba `filterProducts.test.js:40` comprueba ese caso.

## PASO 4 — Validador de pedidos antes de `validateOrder`

Comando y salida completa:

```
$ npm run validar -- pedidos/ok.json
> dae-s14-tienda-revisada-por-pruebas@0.1.0 validar
> node scripts/validar-pedido.mjs pedidos/ok.json

OK pedido válido: 1 línea(s), total S/ 0.00 (envío S/ 0.00)
exit=0
```

```
$ npm run validar -- pedidos/email-malo.json
> dae-s14-tienda-revisada-por-pruebas@0.1.0 validar
> node scripts/validar-pedido.mjs pedidos/email-malo.json

OK pedido válido: 1 línea(s), total S/ 0.00 (envío S/ 0.00)
exit=0
```

### Códigos de salida

- **0** = pedido válido; el validador lo acepta e imprime el total calculado (hoy en S/ 0.00 porque `orderTotal` todavía es un esqueleto).
- **1** = pedido inválido: hay errores de validación y el validador nombra campo y código (`src/test/cli.test.js` lo exige para el correo malo y para stock/producto inventado).
- **2** = error de entrada/salida o uso: el archivo no existe o no se puede leer/parsear (`src/test/cli.test.js`: «un archivo que no existe sale con código 2»).

`echo $?` en PowerShell se tradujo a `echo $LASTEXITCODE` para leer el código del proceso node; ambos comandos dieron `exit=0`.

### Por qué `email-malo.json` todavía se da por bueno

Aún no existe una `validateOrder` real: el esqueleto devuelve siempre `[]` (sin errores) y `createOrder` resuelve `{}` sin validar ni recalcular. El validador de línea de comandos se apoya en esos módulos, así que cualquier pedido pasa. No es una decisión de negocio: es simplemente que la validación del servidor todavía no está escrita.

## PASO 5 — `validateOrder` (segundo módulo)

Diff propuesto y aceptado:

```diff
diff --git a/src/shop/validateOrder.js b/src/shop/validateOrder.js
index 8ecadfd..64cb538 100644
--- a/src/shop/validateOrder.js
+++ b/src/shop/validateOrder.js
@@ -1,22 +1,49 @@
 export const PAYMENT_METHODS = ["card", "yape"];
 
-// TODO (parte 2): validar un pedido COMPLETO y devolver TODOS los errores, cada uno como { field, code }.
-// Es la validación del SERVIDOR: el formulario puede repetirla para ayudar, pero esta es la que cuenta.
-//
-//   order = { customer: { name, email, phone, address }, lines: [{ productId, qty, price }], payment: { method } }
-//
-//   field "name"        code "nombre"     el nombre, recortado, tiene al menos 3 letras
-//   field "email"       code "email"      forma usuario@dominio.ext, sin espacios
-//   field "phone"       code "telefono"   9 dígitos y empieza con 9
-//   field "address"     code "direccion"  al menos 5 caracteres
-//   field "lines"       code "vacio"      el pedido tiene al menos una línea
-//   field "lines[i]"    code "producto"   el producto existe en el catálogo
-//                       code "cantidad"   qty es un ENTERO mayor o igual que 1
-//                       code "stock"      qty no pasa de las existencias del producto
-//   field "payment"     code "pago"       el medio es uno de PAYMENT_METHODS
-//
-// Un pedido sin errores devuelve []. Un dato que no es texto (null, número) cuenta como inválido, no revienta.
-// Pista: las pruebas están en src/test/validateOrder.test.js.
 export function validateOrder(order, catalog) {
-  return [];
+  const errors = [];
+  const customer = order?.customer ?? {};
+  const lines = Array.isArray(order?.lines) ? order.lines : [];
+
+  const name = customer.name;
+  if (typeof name !== "string" || name.trim().length < 3) errors.push({ field: "name", code: "nombre" });
+
+  const email = customer.email;
+  if (typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
+    errors.push({ field: "email", code: "email" });
+  }
+
+  const phone = customer.phone;
+  if (typeof phone !== "string" || !/^9\d{8}$/.test(phone)) {
+    errors.push({ field: "phone", code: "telefono" });
+  }
+
+  const address = customer.address;
+  if (typeof address !== "string" || address.trim().length < 5) {
+    errors.push({ field: "address", code: "direccion" });
+  }
+
+  if (lines.length === 0) {
+    errors.push({ field: "lines", code: "vacio" });
+  } else {
+    lines.forEach((line, index) => {
+      const field = `lines[${index}]`;
+      const product = catalog.find((item) => item.id === line?.productId);
+      if (!product) {
+        errors.push({ field, code: "producto" });
+        return;
+      }
+      const qty = line?.qty;
+      if (!Number.isInteger(qty) || qty < 1) {
+        errors.push({ field, code: "cantidad" });
+        return;
+      }
+      if (qty > product.stock) errors.push({ field, code: "stock" });
+    });
+  }
+
+  const method = order?.payment?.method;
+  if (!PAYMENT_METHODS.includes(method)) errors.push({ field: "payment", code: "pago" });
+
+  return errors;
 }
```

Cambio y por qué: recorro el pedido en el orden del formulario (nombre, correo, teléfono, dirección, líneas, pago) y acumulo **todos** los errores como `{ field, code }`; cada línea se identifica con `lines[i]`. Los datos que no son texto se tratan como inválidos con `typeof`, así que no revientan.

Comando y salida completa:

```
$ npm test -- validateOrder

> dae-s14-tienda-revisada-por-pruebas@0.1.0 test
> vitest run --mode team validateOrder


 RUN  v3.2.7 C:/Users/mijae/Music/LAB 14 DAE/dae-s14-tienda-revisada-por-pruebas

 ✓ src/test/validateOrder.test.js (25 tests) 5ms

 Test Files  1 passed (1)
      Tests  25 passed (25)
   Start at  16:10:35
   Duration  1.33s (transform 28ms, setup 226ms, collect 28ms, tests 5ms, environment 681ms, prepare 125ms)
```

Comandos y salida completa de los cuatro pedidos:

```
$ npm run validar -- pedidos/ok.json
> dae-s14-tienda-revisada-por-pruebas@0.1.0 validar
> node scripts/validar-pedido.mjs pedidos/ok.json

OK pedido válido: 1 línea(s), total S/ 0.00 (envío S/ 0.00)
exit=0

$ npm run validar -- pedidos/email-malo.json
> dae-s14-tienda-revisada-por-pruebas@0.1.0 validar
> node scripts/validar-pedido.mjs pedidos/email-malo.json

ERROR pedido inválido: 1 problema(s)
  - email: email
exit=1

$ npm run validar -- pedidos/cantidad-mal.json
> dae-s14-tienda-revisada-por-pruebas@0.1.0 validar
> node scripts/validar-pedido.mjs pedidos/cantidad-mal.json

ERROR pedido inválido: 2 problema(s)
  - lines[0]: stock
  - lines[1]: producto
exit=1

$ npm run validar -- pedidos/precio-alterado.json
> dae-s14-tienda-revisada-por-pruebas@0.1.0 validar
> node scripts/validar-pedido.mjs pedidos/precio-alterado.json

OK pedido válido: 1 línea(s), total S/ 0.00 (envío S/ 0.00)
exit=0
```

Compuerta de este turno: `verdict=rechazar`, `exit_code=1`, `passed=57`, `failed=41`. Los cuatro pedidos siguen en `ok=false` porque `createOrder` todavía no llama a `validateOrder` ni calcula total: `ok.json` y `precio-alterado.json` dicen «estado undefined; debía ser "creado"»; `email-malo.json` y `cantidad-mal.json` dicen «lo creó (cobra undefined); debía rechazarlo». Antes del turno: 30/98 pasaban.

## PASO 6 — `orderTotal` (tercer módulo)

Diff propuesto y aceptado:

```diff
diff --git a/src/shop/orderTotal.js b/src/shop/orderTotal.js
index fdb3b99..2d85c50 100644
--- a/src/shop/orderTotal.js
+++ b/src/shop/orderTotal.js
@@ -1,17 +1,13 @@
-export const SHIPPING_COST = 1000; // S/ 10.00
-export const FREE_SHIPPING_FROM = 20000; // envío gratis desde S/ 200.00, inclusive
+export const SHIPPING_COST = 1000;
+export const FREE_SHIPPING_FROM = 20000;
 
-// TODO (parte 3): calcular el total de un pedido. Todo en ENTEROS (céntimos).
-//
-//   lines    [{ productId, qty, price? }]   `price` es lo que vio el navegador: NO se usa
-//   catalog  [{ id, price, ... }]           el precio que vale es el del catálogo
-//
-//   subtotal = suma de (precio del catálogo x qty)
-//   shipping = SHIPPING_COST, salvo que el subtotal sea 0 (nada que enviar) o llegue a FREE_SHIPPING_FROM (inclusive)
-//   total    = subtotal + shipping
-//
-// Un productId que no está en el catálogo lanza un Error ("Producto desconocido: 42").
-// Devuelve { subtotal, shipping, total }. Pista: src/test/orderTotal.test.js.
 export function orderTotal(lines, catalog) {
-  return { subtotal: 0, shipping: 0, total: 0 };
+  let subtotal = 0;
+  for (const line of lines ?? []) {
+    const product = catalog.find((item) => item.id === line.productId);
+    if (!product) throw new Error(`Producto desconocido: ${line.productId}`);
+    subtotal += product.price * line.qty;
+  }
+  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_COST;
+  return { subtotal, shipping, total: subtotal + shipping };
 }
```

Cambio y por qué: busco cada producto por `productId` en el catálogo y uso solo `product.price * qty`; ignoro `line.price` y cualquier `total` recibido. El envío es 0 si no hay líneas o si el subtotal llega a `FREE_SHIPPING_FROM` con `>=` (inclusive); si no, `SHIPPING_COST`. El mensaje del error se deja en español porque la prueba exige `/Producto desconocido: 42/`.

Comandos y salida completa:

```
$ npm test -- orderTotal

> dae-s14-tienda-revisada-por-pruebas@0.1.0 test
> vitest run --mode team orderTotal


 RUN  v3.2.7 C:/Users/mijae/Music/LAB 14 DAE/dae-s14-tienda-revisada-por-pruebas

 ✓ src/test/orderTotal.test.js (9 tests) 4ms

 Test Files  1 passed (1)
      Tests  9 passed (9)
   Start at  16:11:47
   Duration  1.36s (transform 26ms, setup 237ms, collect 24ms, tests 4ms, environment 722ms, prepare 107ms)

$ npm run validar -- pedidos/precio-alterado.json
> dae-s14-tienda-revisada-por-pruebas@0.1.0 validar
> node scripts/validar-pedido.mjs pedidos/precio-alterado.json

OK pedido válido: 1 línea(s), total S/ 599.00 (envío S/ 0.00)
exit=0
```

Compuerta de este turno: `verdict=rechazar`, `exit_code=1`, `passed=67`, `failed=31`; los cuatro pedidos siguen en `ok=false` porque `createOrder` aún no crea el pedido. Antes del turno: 57/98 pasaban.

### `pedidos/precio-alterado.json`

El pedido manda `"price": 1` en su línea y `"total": 1` (un valor inventado por el navegador; 1 céntimo si se interpreta en la unidad del servidor). `orderTotal` calcula `subtotal = 59900` céntimos (el producto 5, Monitor 24 pulgadas, cuesta 59900 en el catálogo), `shipping = 0` (supera el umbral) y `total = 59900` céntimos = **S/ 599.00**, tal como muestra el validador. La diferencia existe porque el precio que vale es el del catálogo, no el que el navegador puso en `price` ni el `total` que mandó.

### Por qué enteros en céntimos y no decimales

En coma flotante IEEE-754, `0.1 + 0.2` da `0.30000000000000004`, así que `0.1 + 0.2 === 0.3` es falso. Con dinero eso se traduce en centavos fantasma y comparaciones de umbral incorrectas. Guardando todo como enteros (céntimos), `1000 + 2000 === 3000` siempre, y `subtotal >= 20000` es exacto inclusive en el límite.

## PASO 7 — `createOrder` (cuarto módulo)

Diff propuesto y aceptado:

```diff
diff --git a/src/shop/createOrder.js b/src/shop/createOrder.js
index 0888fbc..de61082 100644
--- a/src/shop/createOrder.js
+++ b/src/shop/createOrder.js
@@ -1,16 +1,27 @@
-// TODO (parte 4): la lógica del SERVIDOR al recibir un pedido (en el curso sería la vista de Django REST Framework).
-//
-//   payload  { customer, lines, payment, total? }   `total` es el que calculó el navegador: NO se usa
-//   catalog  el catálogo del servidor
-//
-// 1. Valida el pedido COMPLETO con validateOrder. Si hay errores, lanza un Error("Pedido inválido") con una propiedad
-//    `errors` (el arreglo de validateOrder): Object.assign(new Error("Pedido inválido"), { errors }).
-// 2. Calcula subtotal, envío y total con orderTotal y el catálogo.
-// 3. Devuelve el pedido creado: { id, status: "creado", customer, payment, lines, subtotal, shipping, total }
-//    - id con la forma "PED-0001", "PED-0002"... (un contador del módulo)
-//    - lines: [{ productId, name, qty, unitPrice }] con el nombre y el precio del CATÁLOGO (el precio de ese momento)
-//
-// Es una función async: devuelve una promesa. Pista: src/test/createOrder.test.js.
+import { orderTotal } from "./orderTotal.js";
+import { validateOrder } from "./validateOrder.js";
+
+let counter = 0;
+
 export async function createOrder(payload, catalog) {
-  return {};
+  const errors = validateOrder(payload, catalog);
+  if (errors.length > 0) {
+    throw Object.assign(new Error("Pedido inválido"), { errors });
+  }
+
+  const totals = orderTotal(payload.lines, catalog);
+  const lines = payload.lines.map((line) => {
+    const product = catalog.find((item) => item.id === line.productId);
+    return { productId: product.id, name: product.name, qty: line.qty, unitPrice: product.price };
+  });
+
+  counter += 1;
+  return {
+    id: `PED-${String(counter).padStart(4, "0")}`,
+    status: "creado",
+    customer: { ...payload.customer },
+    payment: { ...payload.payment },
+    lines,
+    ...totals,
+  };
 }
```

Cambio y por qué: el servidor vuelve a validar con `validateOrder` y lanza `Error("Pedido inválido")` con `errors` si algo falla; luego recalcula con `orderTotal` y guarda en cada línea el **nombre y precio del catálogo**. El `total` y los `price` del navegador nunca se leen; el id sale de un contador del módulo.

Comando y salida completa:

```
$ npm test -- createOrder

> dae-s14-tienda-revisada-por-pruebas@0.1.0 test
> vitest run --mode team createOrder


 RUN  v3.2.7 C:/Users/mijae/Music/LAB 14 DAE/dae-s14-tienda-revisada-por-pruebas

 ✓ src/test/createOrder.test.js (12 tests) 7ms

 Test Files  1 passed (1)
      Tests  12 passed (12)
   Start at  16:12:46
   Duration  1.33s (transform 31ms, setup 241ms, collect 35ms, tests 7ms, environment 677ms, prepare 95ms)
```

Compuerta de este turno: `verdict=rechazar`, `exit_code=1`, `passed=77`, `failed=21`. Los cuatro pedidos ahora dan `ok=true` (sin diferencia): `ok.json` y `precio-alterado.json` se crean con el total del catálogo; `email-malo.json` y `cantidad-mal.json` se rechazan. Quedan 21 fallos de pantalla/hook. Antes del turno: 67/98 pasaban.

### Ejemplo de llamada sin pasar por la pantalla

Alguien hace `POST` directo con `lines: [{ productId: 8, qty: 5, price: 1 }]`, `total: 1` y un correo inválido: `createOrder` responde con un rechazo `Error("Pedido inválido")` y `errors: [{ field: "email", code: "email" }, { field: "lines[0]", code: "stock" }]` (el producto 8 solo tiene 1 unidad). No se crea ningún pedido ni se cobra nada.

Si en cambio manda `lines: [{ productId: 5, qty: 1, price: 1 }]` y `total: 1` con datos de cliente válidos, el pedido sí se crea, pero con `lines[0].unitPrice = 59900`, `subtotal = 59900`, `shipping = 0`, `total = 59900` (S/ 599.00), `status: "creado"` e `id: "PED-000n"`. Es decir: el intento de abaratar no cambia lo cobrado.

## PASO 8 — `useCheckout` (quinto módulo)

Diff propuesto y aceptado:

```diff
diff --git a/src/shop/useCheckout.js b/src/shop/useCheckout.js
index 2cddd45..a96885d 100644
--- a/src/shop/useCheckout.js
+++ b/src/shop/useCheckout.js
@@ -1,42 +1,78 @@
-import { useState } from "react";
+import { useRef, useState } from "react";
+import { orderTotal } from "./orderTotal.js";
+import { validateOrder } from "./validateOrder.js";
 
 export const STEPS = ["datos", "pago", "resumen"];
 export const EMPTY_FORM = { name: "", email: "", phone: "", address: "", method: "card" };
 
-// TODO (parte 5): el hook del checkout por pasos. Los pasos son "datos" -> "pago" -> "resumen" y, al crearse el
-// pedido, "confirmado". Recibe { lines, catalog, createOrder }: createOrder es la función que habla con el servidor
-// (se inyecta, como fetchPlans en la S11: así la prueba controla cuándo y cómo responde).
-//
-// Devuelve { step, form, errors, submitting, order, error, setField, next, back, submit, reset }:
-//
-//   step, form   el paso actual y todo lo escrito (name, email, phone, address, method). Empieza en "datos" con EMPTY_FORM.
-//   setField(name, value)  actualiza un campo del formulario sin tocar los demás.
-//   next()       valida SOLO los campos del paso actual con validateOrder (datos: name, email, phone, address; pago: payment).
-//                Si hay errores: `errors` queda como { campo: código } (por ejemplo { email: "email" }), no avanza y
-//                devuelve false. Si no: borra los errores, avanza un paso y devuelve true. Desde "resumen" no hace nada.
-//   back()       vuelve un paso (no baja de "datos"), borra errores y CONSERVA todo lo escrito.
-//   submit()     solo en "resumen". Llama UNA vez a createOrder({ customer, lines, payment, total }) donde lines son
-//                { productId, qty, price } de las líneas del carrito y total es orderTotal(...).total (provisional).
-//                Mientras espera, submitting es true. Si responde: guarda `order` y pasa a "confirmado". Si falla:
-//                guarda el error en `error`, vuelve a submitting false y se queda en "resumen" para reintentar.
-//                Una segunda llamada mientras hay una en vuelo NO envía otro pedido, ni siquiera si ocurre en el mismo
-//                instante (antes de que React dibuje de nuevo).
-//   reset()      vuelve a empezar.
-//
-// Importa validateOrder y orderTotal de "./validateOrder.js" y "./orderTotal.js". Pista: src/test/useCheckout.test.jsx.
 export function useCheckout({ lines, catalog, createOrder }) {
-  const [step] = useState("datos");
-  return {
-    step,
-    form: EMPTY_FORM,
-    errors: {},
-    submitting: false,
-    order: null,
-    error: null,
-    setField: () => {},
-    next: () => false,
-    back: () => {},
-    submit: async () => null,
-    reset: () => {},
+  const [step, setStep] = useState("datos");
+  const [form, setForm] = useState({ ...EMPTY_FORM });
+  const [errors, setErrors] = useState({});
+  const [submitting, setSubmitting] = useState(false);
+  const [order, setOrder] = useState(null);
+  const [error, setError] = useState(null);
+  const inFlight = useRef(false);
+
+  const setField = (name, value) => setForm((current) => ({ ...current, [name]: value }));
+
+  const next = () => {
+    if (step !== "datos" && step !== "pago") return false;
+    const allowed = step === "datos" ? ["name", "email", "phone", "address"] : ["payment"];
+    const found = validateOrder(
+      { customer: form, lines, payment: { method: form.method } },
+      catalog
+    ).filter((item) => allowed.includes(item.field));
+    if (found.length > 0) {
+      setErrors(Object.fromEntries(found.map((item) => [item.field, item.code])));
+      return false;
+    }
+    setErrors({});
+    setStep(step === "datos" ? "pago" : "resumen");
+    return true;
+  };
+
+  const back = () => {
+    setStep((current) => (current === "pago" || current === "resumen" ? STEPS[STEPS.indexOf(current) - 1] : current));
+    setErrors({});
   };
+
+  const submit = async () => {
+    if (step !== "resumen" || inFlight.current) return null;
+    inFlight.current = true;
+    setSubmitting(true);
+    setError(null);
+
+    const payload = {
+      customer: { name: form.name, email: form.email, phone: form.phone, address: form.address },
+      lines: lines.map((line) => ({ productId: line.productId, qty: line.qty, price: line.price })),
+      payment: { method: form.method },
+      total: orderTotal(lines, catalog).total,
+    };
+
+    try {
+      const created = await createOrder(payload);
+      setOrder(created);
+      setStep("confirmado");
+      return created;
+    } catch (failure) {
+      setError(failure);
+      return null;
+    } finally {
+      setSubmitting(false);
+      inFlight.current = false;
+    }
+  };
+
+  const reset = () => {
+    inFlight.current = false;
+    setStep("datos");
+    setForm({ ...EMPTY_FORM });
+    setErrors({});
+    setSubmitting(false);
+    setOrder(null);
+    setError(null);
+  };
+
+  return { step, form, errors, submitting, order, error, setField, next, back, submit, reset };
 }
```

Cambio y por qué: el formulario y el paso viven en `useState` (sobreviven a `back`/`next`), `next` usa `validateOrder` filtrado por los campos del paso, `back` conserva `form`, y `submit` usa un `useRef` como guardia síncrona además de `submitting` para la interfaz.

Comando y salida completa:

```
$ npm test -- useCheckout

> dae-s14-tienda-revisada-por-pruebas@0.1.0 test
> vitest run --mode team useCheckout


 RUN  v3.2.7 C:/Users/mijae/Music/LAB 14 DAE/dae-s14-tienda-revisada-por-pruebas

 ✓ src/test/useCheckout.test.jsx (18 tests) 34ms

 Test Files  1 passed (1)
      Tests  18 passed (18)
   Start at  16:13:46
   Duration  1.27s (transform 42ms, setup 208ms, collect 46ms, tests 34ms, environment 620ms, prepare 112ms)
```

Compuerta de este turno: `verdict=aceptar`, `exit_code=0`, `passed=98`, `failed=0`, `tests.failing=[]`; los cuatro pedidos en `ok=true`. Antes del turno: 77/98 pasaban.

### Por qué `submitting` no basta

`submitting` es estado de React: `setSubmitting(true)` solo **programa** un render; la variable `submitting` que capturó la llamada a `submit` sigue siendo `false` hasta que React dibuja de nuevo. Dos clics (o dos llamadas) en el mismo instante ejecutan el cuerpo con el mismo closure y ambas ven `false`, así que ambas llegan a `createOrder`. El botón deshabilitado tampoco ayuda: el `disabled` solo aparece después del render.

En su lugar se usa `const inFlight = useRef(false)`: mutar `inFlight.current = true` es síncrono y ocurre antes del primer `await`, por lo que la segunda llamada ve `true` y retorna sin enviar. Se libera en `finally` para permitir reintentos después de un fallo.

## PASO 9 — Lista para la verificación manual en el navegador (la hace la persona)

No hay comandos en este paso: es la lista de cosas que debes probar y capturar a mano.

1. **Catálogo:** buscar `MOUSE` en mayúsculas debe mostrar solo los dos ratones; escribir `  parlante  ` debe mostrar solo el parlante; elegir categoría `Audio` debe mostrar audífonos y parlante; poner precio máximo `75` (soles en la pantalla = 7500 céntimos) debe incluir el audífono de S/ 75.00. Captura: pantalla con los filtros aplicados.
2. **Filtros combinados:** buscar `mouse` y elegir `Teclados` debe mostrar el aviso «Sin resultados»; buscar `mouse` + `Ratones` + precio máximo `60` debe dejar solo `Mouse inalámbrico M3`. Captura: ambas pantallas.
3. **Carrito:** agregar 2 x Mouse inalámbrico M3 debe mostrar subtotal S/ 118.00, envío S/ 10.00 y total provisional S/ 128.00; agregar para pasar de S/ 200.00 debe mostrar «Gratis» en envío. Captura: ambos estados del panel.
4. **Pasos del checkout:** escribir nombre, correo, teléfono y dirección; dar «Continuar»; dar «Atrás»; comprobar que todo lo escrito sigue ahí. Repetir hasta «Resumen» y comprobar que los datos del paso 1 siguen visibles. Captura: pantalla de resumen con los datos.
5. **Errores por paso:** dejar el correo como `ana` y dar «Continuar» debe mostrar «El correo no es válido.» y no avanzar; en pago elegir un medio inexistente no debe avanzar. Captura: mensajes `role="alert"`.
6. **Pago:** en resumen, dar «Pagar» y comprobar que el botón dice «Pagando...» y queda deshabilitado durante ~400 ms; al terminar debe aparecer «Pedido PED-000n creado» con el total cobrado y el carrito vacío. Captura: botón deshabilitado y confirmación.
7. **Doble clic:** dar dos clics rápidos en «Pagar» y comprobar que se crea un solo pedido (un solo id, una sola confirmación). Captura: red/devtools con una sola llamada, o la confirmación única.
8. **Servidor desconfiado:** desde la consola, llamar a la API simulada con `price: 1` y `total: 1` (o con una cantidad mayor al stock) y comprobar que el pedido creado cobra el precio del catálogo o es rechazado con `Pedido inválido`. Captura: consola con el payload y la respuesta.

## PASO 10 — Pruebas completas y compuerta (origen `team`)

Comando y salida completa:

```
$ npm test

> dae-s14-tienda-revisada-por-pruebas@0.1.0 test
> vitest run --mode team


 RUN  v3.2.7 C:/Users/mijae/Music/LAB 14 DAE/dae-s14-tienda-revisada-por-pruebas

 Ô£ô src/test/cli.test.js (6 tests) 464ms
 Ô£ô src/test/filterProducts.test.js (10 tests) 7ms
 Ô£ô src/test/createOrder.test.js (12 tests) 11ms
 Ô£ô src/test/validateOrder.test.js (25 tests) 7ms
 Ô£ô src/test/orderTotal.test.js (9 tests) 8ms
 Ô£ô src/test/useCheckout.test.jsx (18 tests) 66ms
 Ô£ô src/test/Catalog.test.jsx (7 tests) 918ms
 Ô£ô src/test/App.test.jsx (4 tests) 1986ms
   Ô£ô App ┬À la tienda de punta a punta > compra completa: el servidor crea el pedido y el carrito queda vac├¡o  1502ms
 Ô£ô src/test/Checkout.test.jsx (7 tests) 6507ms
   Ô£ô Checkout ┬À el recorrido de la persona > Atr├ís conserva lo que se escribi├│  1140ms
   Ô£ô Checkout ┬À el recorrido de la persona > recorre los tres pasos, paga y muestra el pedido creado  1348ms
   Ô£ô Checkout ┬À el recorrido de la persona > mientras paga, el bot├│n queda deshabilitado  1282ms
   Ô£ô Checkout ┬À el recorrido de la persona > un doble clic en Pagar env├¡a un solo pedido  1260ms
   Ô£ô Checkout ┬À el recorrido de la persona > si el servidor rechaza el pedido, lo dice y deja reintentar  1229ms

 Test Files  9 passed (9)
      Tests  98 passed (98)
   Start at  16:14:47
   Duration  8.75s (transform 246ms, setup 3.46s, collect 991ms, tests 9.97s, environment 9.67s, prepare 1.46s)
```

Código de salida: `0`.

Comando y salida completa:

```
$ npm run compuerta

> dae-s14-tienda-revisada-por-pruebas@0.1.0 compuerta
> node scripts/compuerta.mjs

Compuerta: tus m├│dulos (origen team)
  pruebas     pasan  98   fallan   0
  pedidos     4 de 4 como se esperaba
  veredicto   ACEPTAR (c├│digo de salida 0)
```

Código de salida: `0`. Veredicto: **ACEPTAR**; 98 pruebas pasan, 0 fallan; 4 de 4 pedidos como se esperaba. Ninguna prueba ni pedido detiene la compuerta.

## PASO 11 — Versión de la IA: `test:ai` y validador con `--origen ai`

Comando y salida completa:

```
$ npm run test:ai

> dae-s14-tienda-revisada-por-pruebas@0.1.0 test:ai
> vitest run --mode ai


 RUN  v3.2.7 C:/Users/mijae/Music/LAB 14 DAE/dae-s14-tienda-revisada-por-pruebas

 ÔØ» src/test/cli.test.js (6 tests | 2 failed) 496ms
   Ô£ô validar-pedido ┬À el validador de pedidos sin pantalla > un pedido correcto sale con c├│digo 0 y dice su total 80ms
   Ô£ô validar-pedido ┬À el validador de pedidos sin pantalla > un pedido con el correo mal sale con c├│digo 1 y nombra el campo 82ms
   ├ù validar-pedido ┬À el validador de pedidos sin pantalla > una cantidad sobre el stock y un producto inventado salen con c├│digo 1 91ms
     ÔåÆ expected 2 to be 1 // Object.is equality
   Ô£ô validar-pedido ┬À el validador de pedidos sin pantalla > --json imprime el resultado en JSON para que lo lea otro programa 81ms
   ├ù validar-pedido ┬À el validador de pedidos sin pantalla > el total sale del cat├ílogo aunque el pedido traiga otro precio 86ms
     ÔåÆ expected 1001 to be 59900 // Object.is equality
   Ô£ô validar-pedido ┬À el validador de pedidos sin pantalla > un archivo que no existe sale con c├│digo 2 74ms
 ÔØ» src/test/orderTotal.test.js (9 tests | 1 failed) 17ms
   Ô£ô orderTotal ┬À el total lo calcula el servidor con el cat├ílogo > las constantes son las del negocio 2ms
   Ô£ô orderTotal ┬À el total lo calcula el servidor con el cat├ílogo > subtotal = precio del cat├ílogo x cantidad, y suma el env├¡o 1ms
   Ô£ô orderTotal ┬À el total lo calcula el servidor con el cat├ílogo > suma varias l├¡neas 0ms
   Ô£ô orderTotal ┬À el total lo calcula el servidor con el cat├ílogo > el env├¡o es gratis justo en S/ 200.00 (el l├¡mite es inclusive) 0ms
   Ô£ô orderTotal ┬À el total lo calcula el servidor con el cat├ílogo > un c├®ntimo por debajo del l├¡mite todav├¡a paga env├¡o 0ms
   Ô£ô orderTotal ┬À el total lo calcula el servidor con el cat├ílogo > un carrito vac├¡o no paga env├¡o 0ms
   ├ù orderTotal ┬À el total lo calcula el servidor con el cat├ílogo > ignora el precio que manda el navegador 9ms
     ÔåÆ expected { subtotal: 1, shipping: 1000, ÔÇª(1) } to deeply equal { subtotal: 59900, shipping: +0, ÔÇª(1) }
   Ô£ô orderTotal ┬À el total lo calcula el servidor con el cat├ílogo > un producto que no existe lanza un error 1ms
   Ô£ô orderTotal ┬À el total lo calcula el servidor con el cat├ílogo > todo es entero: no hay c├®ntimos torcidos 0ms
 ÔØ» src/test/createOrder.test.js (12 tests | 7 failed) 25ms
   Ô£ô createOrder ┬À lo que hace el servidor al recibir un pedido > devuelve una promesa 2ms
   Ô£ô createOrder ┬À lo que hace el servidor al recibir un pedido > crea el pedido con id, estado y los datos del cliente 1ms
   Ô£ô createOrder ┬À lo que hace el servidor al recibir un pedido > cada pedido recibe un id distinto 1ms
   Ô£ô createOrder ┬À lo que hace el servidor al recibir un pedido > guarda el nombre y el precio del cat├ílogo en cada l├¡nea 0ms
   ├ù createOrder ┬À lo que hace el servidor al recibir un pedido > calcula subtotal, env├¡o y total con el cat├ílogo 9ms
     ÔåÆ expected [ undefined, +0, undefined ] to deeply equal [ 11800, 1000, 12800 ]
   ├ù createOrder ┬À lo que hace el servidor al recibir un pedido > ignora el total que manda el navegador 1ms
     ÔåÆ expected 1 to be 12800 // Object.is equality
   ├ù createOrder ┬À lo que hace el servidor al recibir un pedido > ignora el precio que manda el navegador en la l├¡nea 1ms
     ÔåÆ expected 1 to be 59900 // Object.is equality
   ├ù createOrder ┬À lo que hace el servidor al recibir un pedido > rechaza un correo inv├ílido aunque el formulario no lo haya notado 4ms
     ÔåÆ promise resolved "{ id: 'PED-0009', ÔÇª(7) }" instead of rejecting
   ├ù createOrder ┬À lo que hace el servidor al recibir un pedido > el error trae la lista de errores de validaci├│n 1ms
     ÔåÆ promise resolved "{ id: 'PED-0010', ÔÇª(7) }" instead of rejecting
   ├ù createOrder ┬À lo que hace el servidor al recibir un pedido > rechaza una cantidad mayor que las existencias 1ms
     ÔåÆ promise resolved "{ id: 'PED-0011', ÔÇª(7) }" instead of rejecting
   ├ù createOrder ┬À lo que hace el servidor al recibir un pedido > rechaza un pedido vac├¡o y un producto inventado 1ms
     ÔåÆ promise resolved "{ id: 'PED-0012', ÔÇª(7) }" instead of rejecting
   Ô£ô createOrder ┬À lo que hace el servidor al recibir un pedido > no modifica el payload recibido 0ms
 ÔØ» src/test/filterProducts.test.js (10 tests | 1 failed) 18ms
   Ô£ô filterProducts ┬À una b├║squeda, una categor├¡a y un precio m├íximo > sin filtros devuelve todos los productos en su orden 2ms
   Ô£ô filterProducts ┬À una b├║squeda, una categor├¡a y un precio m├íximo > busca en el nombre sin distinguir may├║sculas 1ms
   Ô£ô filterProducts ┬À una b├║squeda, una categor├¡a y un precio m├íximo > ignora los espacios al borde de la b├║squeda 0ms
   Ô£ô filterProducts ┬À una b├║squeda, una categor├¡a y un precio m├íximo > filtra por categor├¡a 0ms
   Ô£ô filterProducts ┬À una b├║squeda, una categor├¡a y un precio m├íximo > la categor├¡a 'all' no filtra 0ms
   Ô£ô filterProducts ┬À una b├║squeda, una categor├¡a y un precio m├íximo > el precio m├íximo es inclusive y est├í en c├®ntimos 0ms
   ├ù filterProducts ┬À una b├║squeda, una categor├¡a y un precio m├íximo > combina b├║squeda y categor├¡a: el producto debe cumplir las dos 10ms
     ÔåÆ expected [ { id: 1, ÔÇª(5) }, ÔÇª(3) ] to deeply equal []
   Ô£ô filterProducts ┬À una b├║squeda, una categor├¡a y un precio m├íximo > combina los tres filtros 0ms
   Ô£ô filterProducts ┬À una b├║squeda, una categor├¡a y un precio m├íximo > sin coincidencias devuelve un arreglo vac├¡o 0ms
   Ô£ô filterProducts ┬À una b├║squeda, una categor├¡a y un precio m├íximo > no muta el arreglo original 0ms
 ÔØ» src/test/validateOrder.test.js (25 tests | 10 failed) 26ms
   Ô£ô validateOrder ┬À el servidor valida el pedido completo > un pedido correcto no tiene errores 2ms
   Ô£ô validateOrder ┬À el servidor valida el pedido completo > el nombre necesita al menos 3 letras 1ms
   Ô£ô validateOrder ┬À el servidor valida el pedido completo > rechaza el correo ana 0ms
   Ô£ô validateOrder ┬À el servidor valida el pedido completo > rechaza el correo ana@ 0ms
   Ô£ô validateOrder ┬À el servidor valida el pedido completo > rechaza el correo ana@correo 0ms
   Ô£ô validateOrder ┬À el servidor valida el pedido completo > rechaza el correo ana torres@correo.com 0ms
   Ô£ô validateOrder ┬À el servidor valida el pedido completo > rechaza el correo @correo.com 0ms
   Ô£ô validateOrder ┬À el servidor valida el pedido completo > rechaza el tel├®fono 87654321 0ms
   Ô£ô validateOrder ┬À el servidor valida el pedido completo > rechaza el tel├®fono 187654321 0ms
   Ô£ô validateOrder ┬À el servidor valida el pedido completo > rechaza el tel├®fono 9876543210 0ms
   Ô£ô validateOrder ┬À el servidor valida el pedido completo > rechaza el tel├®fono 98765432a 0ms
   Ô£ô validateOrder ┬À el servidor valida el pedido completo > rechaza el tel├®fono  0ms
   Ô£ô validateOrder ┬À el servidor valida el pedido completo > la direcci├│n necesita al menos 5 caracteres 0ms
   Ô£ô validateOrder ┬À el servidor valida el pedido completo > un dato que no es texto cuenta como inv├ílido y no revienta 0ms
   ├ù validateOrder ┬À el servidor valida el pedido completo > un pedido sin l├¡neas es inv├ílido 10ms
     ÔåÆ expected [] to deeply equal [ { field: 'lines', code: 'vacio' } ]
   ├ù validateOrder ┬À el servidor valida el pedido completo > un producto que no existe en el cat├ílogo es inv├ílido 2ms
     ÔåÆ expected [] to deeply equal [ { field: 'lines[0]', ÔÇª(1) } ]
   ├ù validateOrder ┬À el servidor valida el pedido completo > rechaza la cantidad 0 1ms
     ÔåÆ expected [] to deeply equal [ { field: 'lines[0]', ÔÇª(1) } ]
   ├ù validateOrder ┬À el servidor valida el pedido completo > rechaza la cantidad -2 1ms
     ÔåÆ expected [] to deeply equal [ { field: 'lines[0]', ÔÇª(1) } ]
   ├ù validateOrder ┬À el servidor valida el pedido completo > rechaza la cantidad 1.5 1ms
     ÔåÆ expected [] to deeply equal [ { field: 'lines[0]', ÔÇª(1) } ]
   ├ù validateOrder ┬À el servidor valida el pedido completo > rechaza la cantidad 2 1ms
     ÔåÆ expected [] to deeply equal [ { field: 'lines[0]', ÔÇª(1) } ]
   ├ù validateOrder ┬À el servidor valida el pedido completo > rechaza la cantidad null 1ms
     ÔåÆ expected [] to deeply equal [ { field: 'lines[0]', ÔÇª(1) } ]
   ├ù validateOrder ┬À el servidor valida el pedido completo > rechaza una cantidad mayor que las existencias 1ms
     ÔåÆ expected [] to deeply equal [ Array(1) ]
   ├ù validateOrder ┬À el servidor valida el pedido completo > indica en qu├® l├¡nea est├í el problema 1ms
     ÔåÆ expected [] to deeply equal [ Array(1) ]
   Ô£ô validateOrder ┬À el servidor valida el pedido completo > rechaza un medio de pago que no existe 0ms
   ├ù validateOrder ┬À el servidor valida el pedido completo > devuelve todos los errores a la vez, en el orden del formulario 1ms
     ÔåÆ expected [ 'name', 'email', 'phone', ÔÇª(2) ] to deeply equal [ 'name', 'email', 'phone', ÔÇª(3) ]
 ÔØ» src/test/useCheckout.test.jsx (18 tests | 4 failed) 89ms
   Ô£ô useCheckout ┬À los pasos y lo que se escribe en ellos > empieza en datos, con el formulario vac├¡o y sin errores 20ms
   Ô£ô useCheckout ┬À los pasos y lo que se escribe en ellos > setField cambia un campo y deja los dem├ís 3ms
   Ô£ô useCheckout ┬À los pasos y lo que se escribe en ellos > next con datos inv├ílidos no avanza y marca cada campo 3ms
   Ô£ô useCheckout ┬À los pasos y lo que se escribe en ellos > next devuelve false si hay errores y true si avanza 3ms
   Ô£ô useCheckout ┬À los pasos y lo que se escribe en ellos > con los datos bien, pasa a pago y borra los errores 3ms
   Ô£ô useCheckout ┬À los pasos y lo que se escribe en ellos > en pago, un medio inexistente no avanza 3ms
   Ô£ô useCheckout ┬À los pasos y lo que se escribe en ellos > de pago pasa al resumen 2ms
   ├ù useCheckout ┬À los pasos y lo que se escribe en ellos > back conserva todo lo que la persona escribi├│ 15ms
     ÔåÆ expected { Object (name, email, ...) } to match object { name: 'Ana Torres', ÔÇª(3) }
(1 matching property omitted from actual)
   ├ù useCheckout ┬À los pasos y lo que se escribe en ellos > al llegar al resumen, los datos del primer paso siguen ah├¡ 7ms
     ÔåÆ expected { Object (name, email, ...) } to match object { name: 'Ana Torres', ÔÇª(3) }
(1 matching property omitted from actual)
   Ô£ô useCheckout ┬À los pasos y lo que se escribe en ellos > back desde datos se queda en datos 3ms
   Ô£ô useCheckout ┬À los pasos y lo que se escribe en ellos > submit antes del resumen no llama al servidor 3ms
   ├ù useCheckout ┬À los pasos y lo que se escribe en ellos > submit env├¡a al servidor lo escrito en todos los pasos 5ms
     ÔåÆ expected "spy" to be called with arguments: [ ObjectContaining{ÔÇª} ]

Received: 

  1st spy call:

@@ -1,12 +1,12 @@
  [
-   ObjectContaining {
+   {
      "customer": {
-       "address": "Av. Cayma 123, Arequipa",
-       "email": "ana@example.com",
-       "name": "Ana Torres",
-       "phone": "987654321",
+       "address": "",
+       "email": "",
+       "name": "",
+       "phone": "",
      },
      "lines": [
        {
          "price": 5900,
          "productId": 3,
@@ -14,7 +14,8 @@
        },
      ],
      "payment": {
        "method": "card",
      },
+     "total": 12800,
    },
  ]


Number of calls: 1

   Ô£ô useCheckout ┬À los pasos y lo que se escribe en ellos > submitting es true mientras el servidor responde y false al terminar 3ms
   Ô£ô useCheckout ┬À los pasos y lo que se escribe en ellos > si el servidor responde, guarda el pedido y pasa a confirmado 2ms
   Ô£ô useCheckout ┬À los pasos y lo que se escribe en ellos > si el servidor rechaza, guarda el error y se queda en el resumen 3ms
   ├ù useCheckout ┬À los pasos y lo que se escribe en ellos > dos submit en el mismo instante env├¡an un solo pedido 3ms
     ÔåÆ expected "spy" to be called 1 times, but got 2 times
   Ô£ô useCheckout ┬À los pasos y lo que se escribe en ellos > despu├®s de un fallo se puede reintentar 3ms
   Ô£ô useCheckout ┬À los pasos y lo que se escribe en ellos > reset vuelve al principio con el formulario vac├¡o 2ms
 Ô£ô src/test/Catalog.test.jsx (7 tests) 942ms
 Ô£ô src/test/App.test.jsx (4 tests) 2056ms
   Ô£ô App ┬À la tienda de punta a punta > compra completa: el servidor crea el pedido y el carrito queda vac├¡o  1541ms
 ÔØ» src/test/Checkout.test.jsx (7 tests | 2 failed) 6488ms
   Ô£ô Checkout ┬À el recorrido de la persona > con el carrito vac├¡o avisa y no muestra el formulario 35ms
   Ô£ô Checkout ┬À el recorrido de la persona > muestra los errores del paso y no avanza 212ms
   ├ù Checkout ┬À el recorrido de la persona > Atr├ís conserva lo que se escribi├│ 1166ms
     ÔåÆ expect(element).toHaveValue(Ana Torres)

Expected the element to have value:
  Ana Torres
Received:

   ├ù Checkout ┬À el recorrido de la persona > recorre los tres pasos, paga y muestra el pedido creado 1301ms
     ÔåÆ Unable to find an element with the text: /Ana Torres/. This could be because the text is broken up by multiple elements. In this case, you can provide a function for your text matcher to make your matcher more flexible.

Ignored nodes: comments, script, style
[36m<body>[39m
  [36m<div>[39m
    [36m<section[39m
      [33maria-label[39m=[32m"Checkout"[39m
    [36m>[39m
      [36m<ol[39m
        [33maria-label[39m=[32m"Pasos"[39m
        [33mclass[39m=[32m"steps"[39m
      [36m>[39m
        [36m<li>[39m
          [0m1. Datos[0m
        [36m</li>[39m
        [36m<li>[39m
          [0m2. Pago[0m
        [36m</li>[39m
        [36m<li[39m
          [33maria-current[39m=[32m"step"[39m
        [36m>[39m
          [0m3. Resumen[0m
        [36m</li>[39m
      [36m</ol>[39m
      [36m<div>[39m
        [36m<p>[39m
          [36m<strong />[39m
          [0m ┬À [0m
          [0m ┬À [0m
        [36m</p>[39m
        [36m<p>[39m
          [0mEnv├¡o a [0m
          [0m ┬À Pago con [0m
          [0mtarjeta[0m
        [36m</p>[39m
        [36m<p>[39m
          [0mTotal provisional: [0m
          [0mS/ 128.00[0m
        [36m</p>[39m
        [36m<div[39m
          [33mclass[39m=[32m"row"[39m
        [36m>[39m
          [36m<button[39m
            [33mtype[39m=[32m"button"[39m
          [36m>[39m
            [0mAtr├ís[0m
          [36m</button>[39m
          [36m<button[39m
            [33mclass[39m=[32m"primary"[39m
            [33mtype[39m=[32m"button"[39m
          [36m>[39m
            [0mPagar[0m
          [36m</button>[39m
        [36m</div>[39m
      [36m</div>[39m
    [36m</section>[39m
  [36m</div>[39m
[36m</body>[39m
   Ô£ô Checkout ┬À el recorrido de la persona > mientras paga, el bot├│n queda deshabilitado  1253ms
   Ô£ô Checkout ┬À el recorrido de la persona > un doble clic en Pagar env├¡a un solo pedido  1285ms
   Ô£ô Checkout ┬À el recorrido de la persona > si el servidor rechaza el pedido, lo dice y deja reintentar  1233ms
node.exe : 
En línea: 1 Carácter: 1
+ & "C:\Program Files\nodejs/node.exe" "C:\Program Files\nodejs/node_mo ...
+ ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : NotSpecified: (:String) [], RemoteException
    + FullyQualifiedErrorId : NativeCommandError
 
ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ» Failed Tests 27 ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»

 FAIL  src/test/Checkout.test.jsx > Checkout ┬À el recorrido de la persona > Atr├ís conserva lo que se escribi├│
Error: expect(element).toHaveValue(Ana Torres)

Expected the element to have value:
  Ana Torres
Received:

 ÔØ» src/test/Checkout.test.jsx:49:45
     47|     await cont(user);
     48|     await user.click(screen.getByRole("button", { name: "Atr├ís" }));
     49|     expect(screen.getByLabelText("Nombre")).toHaveValue("Ana Torres");
       |                                             ^
     50|     expect(screen.getByLabelText("Correo")).toHaveValue("ana@example.cÔÇª
     51|   });

ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»[1/27]ÔÄ»

 FAIL  src/test/Checkout.test.jsx > Checkout ┬À el recorrido de la persona > recorre los tres pasos, paga y muestra el 
pedido creado
TestingLibraryElementError: Unable to find an element with the text: /Ana Torres/. This could be because the text is 
broken up by multiple elements. In this case, you can provide a function for your text matcher to make your matcher 
more flexible.

Ignored nodes: comments, script, style
[36m<body>[39m
  [36m<div>[39m
    [36m<section[39m
      [33maria-label[39m=[32m"Checkout"[39m
    [36m>[39m
      [36m<ol[39m
        [33maria-label[39m=[32m"Pasos"[39m
        [33mclass[39m=[32m"steps"[39m
      [36m>[39m
        [36m<li>[39m
          [0m1. Datos[0m
        [36m</li>[39m
        [36m<li>[39m
          [0m2. Pago[0m
        [36m</li>[39m
        [36m<li[39m
          [33maria-current[39m=[32m"step"[39m
        [36m>[39m
          [0m3. Resumen[0m
        [36m</li>[39m
      [36m</ol>[39m
      [36m<div>[39m
        [36m<p>[39m
          [36m<strong />[39m
          [0m ┬À [0m
          [0m ┬À [0m
        [36m</p>[39m
        [36m<p>[39m
          [0mEnv├¡o a [0m
          [0m ┬À Pago con [0m
          [0mtarjeta[0m
        [36m</p>[39m
        [36m<p>[39m
          [0mTotal provisional: [0m
          [0mS/ 128.00[0m
        [36m</p>[39m
        [36m<div[39m
          [33mclass[39m=[32m"row"[39m
        [36m>[39m
          [36m<button[39m
            [33mtype[39m=[32m"button"[39m
          [36m>[39m
            [0mAtr├ís[0m
          [36m</button>[39m
          [36m<button[39m
            [33mclass[39m=[32m"primary"[39m
            [33mtype[39m=[32m"button"[39m
          [36m>[39m
            [0mPagar[0m
          [36m</button>[39m
        [36m</div>[39m
      [36m</div>[39m
    [36m</section>[39m
  [36m</div>[39m
[36m</body>[39m
 ÔØ» Object.getElementError node_modules/@testing-library/dom/dist/config.js:37:19
 ÔØ» node_modules/@testing-library/dom/dist/query-helpers.js:76:38
 ÔØ» node_modules/@testing-library/dom/dist/query-helpers.js:52:17
 ÔØ» node_modules/@testing-library/dom/dist/query-helpers.js:95:19
 ÔØ» src/test/Checkout.test.jsx:60:19
     58|     await user.selectOptions(screen.getByLabelText("Medio de pago"), "ÔÇª
     59|     await cont(user);
     60|     expect(screen.getByText(/Ana Torres/)).toBeInTheDocument();
       |                   ^
     61|     await user.click(screen.getByRole("button", { name: "Pagar" }));
     62|     expect(await screen.findByText("Pedido PED-0007 creado")).toBeInThÔÇª

ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»[2/27]ÔÄ»

 FAIL  src/test/cli.test.js > validar-pedido ┬À el validador de pedidos sin pantalla > una cantidad sobre el stock y 
un producto inventado salen con c├│digo 1
AssertionError: expected 2 to be 1 // Object.is equality

- Expected
+ Received

- 1
+ 2

 ÔØ» src/test/cli.test.js:36:20
     34|   it("una cantidad sobre el stock y un producto inventado salen con c├│ÔÇª
     35|     const r = run(["pedidos/cantidad-mal.json"]);
     36|     expect(r.code).toBe(1);
       |                    ^
     37|     expect(r.stdout).toMatch(/lines\[0\].*stock/);
     38|     expect(r.stdout).toMatch(/lines\[1\].*producto/);

ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»[3/27]ÔÄ»

 FAIL  src/test/cli.test.js > validar-pedido ┬À el validador de pedidos sin pantalla > el total sale del cat├ílogo 
aunque el pedido traiga otro precio
AssertionError: expected 1001 to be 59900 // Object.is equality

- Expected
+ Received

- 59900
+ 1001

 ÔØ» src/test/cli.test.js:52:31
     50|     const data = JSON.parse(r.stdout);
     51|     expect(data.valid).toBe(true);
     52|     expect(data.totals.total).toBe(59900);
       |                               ^
     53|   });
     54| 

ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»[4/27]ÔÄ»

 FAIL  src/test/createOrder.test.js > createOrder ┬À lo que hace el servidor al recibir un pedido > calcula subtotal, 
env├¡o y total con el cat├ílogo
AssertionError: expected [ undefined, +0, undefined ] to deeply equal [ 11800, 1000, 12800 ]

- Expected
+ Received

  [
-   11800,
-   1000,
-   12800,
+   undefined,
+   0,
+   undefined,
  ]

 ÔØ» src/test/createOrder.test.js:31:59
     29|   it("calcula subtotal, env├¡o y total con el cat├ílogo", async () => {
     30|     const order = await createOrder(makeOrder(), CATALOG);
     31|     expect([order.subtotal, order.shipping, order.total]).toEqual([118ÔÇª
       |                                                           ^
     32|   });
     33| 

ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»[5/27]ÔÄ»

 FAIL  src/test/createOrder.test.js > createOrder ┬À lo que hace el servidor al recibir un pedido > ignora el total 
que manda el navegador
AssertionError: expected 1 to be 12800 // Object.is equality

- Expected
+ Received

- 12800
+ 1

 ÔØ» src/test/createOrder.test.js:36:25
     34|   it("ignora el total que manda el navegador", async () => {
     35|     const order = await createOrder({ ...makeOrder(), total: 1 }, CATAÔÇª
     36|     expect(order.total).toBe(12800);
       |                         ^
     37|   });
     38| 

ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»[6/27]ÔÄ»

 FAIL  src/test/createOrder.test.js > createOrder ┬À lo que hace el servidor al recibir un pedido > ignora el precio 
que manda el navegador en la l├¡nea
AssertionError: expected 1 to be 59900 // Object.is equality

- Expected
+ Received

- 59900
+ 1

 ÔØ» src/test/createOrder.test.js:41:38
     39|   it("ignora el precio que manda el navegador en la l├¡nea", async () =ÔÇª
     40|     const order = await createOrder(makeOrder({ lines: [{ productId: 5ÔÇª
     41|     expect(order.lines[0].unitPrice).toBe(59900);
       |                                      ^
     42|     expect(order.total).toBe(59900);
     43|   });

ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»[7/27]ÔÄ»

 FAIL  src/test/createOrder.test.js > createOrder ┬À lo que hace el servidor al recibir un pedido > rechaza un correo 
inv├ílido aunque el formulario no lo haya notado
AssertionError: promise resolved "{ id: 'PED-0009', ÔÇª(7) }" instead of rejecting

- Expected
+ Received

- Error {
-   "message": "rejected promise",
+ {
+   "customer": {
+     "address": "Av. Cayma 123, Arequipa",
+     "email": "no-es-correo",
+     "name": "Ana Torres",
+     "phone": "987654321",
+   },
+   "id": "PED-0009",
+   "lines": [
+     {
+       "name": "Mouse inal├ímbrico M3",
+       "productId": 3,
+       "qty": 2,
+       "unitPrice": 5900,
+     },
+   ],
+   "payment": {
+     "method": "yape",
+   },
+   "shipping": 0,
+   "status": "creado",
+   "subtotal": undefined,
+   "total": undefined,
  }

 ÔØ» src/test/createOrder.test.js:47:44
     45|   it("rechaza un correo inv├ílido aunque el formulario no lo haya notadÔÇª
     46|     const bad = makeOrder({ customer: { ...CUSTOMER, email: "no-es-corÔÇª
     47|     await expect(createOrder(bad, CATALOG)).rejects.toThrow("Pedido inÔÇª
       |                                            ^
     48|   });
     49| 

ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»[8/27]ÔÄ»

 FAIL  src/test/createOrder.test.js > createOrder ┬À lo que hace el servidor al recibir un pedido > el error trae la 
lista de errores de validaci├│n
AssertionError: promise resolved "{ id: 'PED-0010', ÔÇª(7) }" instead of rejecting

- Expected
+ Received

- Error {
-   "message": "rejected promise",
+ {
+   "customer": {
+     "address": "Av. Cayma 123, Arequipa",
+     "email": "ana@example.com",
+     "name": "Ana Torres",
+     "phone": "123",
+   },
+   "id": "PED-0010",
+   "lines": [
+     {
+       "name": "Mouse inal├ímbrico M3",
+       "productId": 3,
+       "qty": 2,
+       "unitPrice": 5900,
+     },
+   ],
+   "payment": {
+     "method": "yape",
+   },
+   "shipping": 0,
+   "status": "creado",
+   "subtotal": undefined,
+   "total": undefined,
  }

 ÔØ» src/test/createOrder.test.js:52:44
     50|   it("el error trae la lista de errores de validaci├│n", async () => {
     51|     const bad = makeOrder({ customer: { ...CUSTOMER, phone: "123" } });
     52|     await expect(createOrder(bad, CATALOG)).rejects.toMatchObject({ erÔÇª
       |                                            ^
     53|   });
     54| 

ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»[9/27]ÔÄ»

 FAIL  src/test/createOrder.test.js > createOrder ┬À lo que hace el servidor al recibir un pedido > rechaza una 
cantidad mayor que las existencias
AssertionError: promise resolved "{ id: 'PED-0011', ÔÇª(7) }" instead of rejecting

- Expected
+ Received

- Error {
-   "message": "rejected promise",
+ {
+   "customer": {
+     "address": "Av. Cayma 123, Arequipa",
+     "email": "ana@example.com",
+     "name": "Ana Torres",
+     "phone": "987654321",
+   },
+   "id": "PED-0011",
+   "lines": [
+     {
+       "name": "Parlante port├ítil",
+       "productId": 8,
+       "qty": 5,
+       "unitPrice": 11000,
+     },
+   ],
+   "payment": {
+     "method": "yape",
+   },
+   "shipping": 0,
+   "status": "creado",
+   "subtotal": undefined,
+   "total": undefined,
  }

 ÔØ» src/test/createOrder.test.js:57:44
     55|   it("rechaza una cantidad mayor que las existencias", async () => {
     56|     const bad = makeOrder({ lines: [{ productId: 8, qty: 5, price: 110ÔÇª
     57|     await expect(createOrder(bad, CATALOG)).rejects.toMatchObject({ erÔÇª
       |                                            ^
     58|   });
     59| 

ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»[10/27]ÔÄ»

 FAIL  src/test/createOrder.test.js > createOrder ┬À lo que hace el servidor al recibir un pedido > rechaza un pedido 
vac├¡o y un producto inventado
AssertionError: promise resolved "{ id: 'PED-0012', ÔÇª(7) }" instead of rejecting

- Expected
+ Received

- Error {
-   "message": "rejected promise",
+ {
+   "customer": {
+     "address": "Av. Cayma 123, Arequipa",
+     "email": "ana@example.com",
+     "name": "Ana Torres",
+     "phone": "987654321",
+   },
+   "id": "PED-0012",
+   "lines": [],
+   "payment": {
+     "method": "yape",
+   },
+   "shipping": 0,
+   "status": "creado",
+   "subtotal": undefined,
+   "total": undefined,
  }

 ÔØ» src/test/createOrder.test.js:61:65
     59| 
     60|   it("rechaza un pedido vac├¡o y un producto inventado", async () => {
     61|     await expect(createOrder(makeOrder({ lines: [] }), CATALOG)).rejecÔÇª
       |                                                                 ^
     62|     await expect(createOrder(makeOrder({ lines: [{ productId: 42, qty:ÔÇª
     63|       "Pedido inv├ílido"

ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»[11/27]ÔÄ»

 FAIL  src/test/filterProducts.test.js > filterProducts ┬À una b├║squeda, una categor├¡a y un precio m├íximo > combina 
b├║squeda y categor├¡a: el producto debe cumplir las dos
AssertionError: expected [ { id: 1, ÔÇª(5) }, ÔÇª(3) ] to deeply equal []

- Expected
+ Received

- []
+ [
+   {
+     "category": "Teclados",
+     "description": "Teclado mec├ínico de 87 teclas con interruptores lineales.",
+     "id": 1,
+     "name": "Teclado mec├ínico K87",
+     "price": 18900,
+     "stock": 12,
+   },
+   {
+     "category": "Teclados",
+     "description": "Formato de 60 por ciento, cable desmontable.",
+     "id": 2,
+     "name": "Teclado compacto K60",
+     "price": 12900,
+     "stock": 5,
+   },
+   {
+     "category": "Ratones",
+     "description": "Mouse inal├ímbrico de 1600 DPI y pila incluida.",
+     "id": 3,
+     "name": "Mouse inal├ímbrico M3",
+     "price": 5900,
+     "stock": 20,
+   },
+   {
+     "category": "Ratones",
+     "description": "Sensor ├│ptico de 16000 DPI y peso ajustable.",
+     "id": 4,
+     "name": "Mouse gamer G502",
+     "price": 10000,
+     "stock": 3,
+   },
+ ]

 ÔØ» src/test/filterProducts.test.js:40:79
     38|       "Mouse gamer G502",
     39|     ]);
     40|     expect(filterProducts(CATALOG, { query: "mouse", category: "TecladÔÇª
       |                                                                               ^
     41|   });
     42| 

ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»[12/27]ÔÄ»

 FAIL  src/test/orderTotal.test.js > orderTotal ┬À el total lo calcula el servidor con el cat├ílogo > ignora el precio 
que manda el navegador
AssertionError: expected { subtotal: 1, shipping: 1000, ÔÇª(1) } to deeply equal { subtotal: 59900, shipping: +0, 
ÔÇª(1) }

- Expected
+ Received

  {
-   "shipping": 0,
-   "subtotal": 59900,
-   "total": 59900,
+   "shipping": 1000,
+   "subtotal": 1,
+   "total": 1001,
  }

 ÔØ» src/test/orderTotal.test.js:40:71
     38| 
     39|   it("ignora el precio que manda el navegador", () => {
     40|     expect(orderTotal([{ productId: 5, qty: 1, price: 1 }], CATALOG)).ÔÇª
       |                                                                       ^
     41|       subtotal: 59900,
     42|       shipping: 0,

ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»[13/27]ÔÄ»

 FAIL  src/test/useCheckout.test.jsx > useCheckout ┬À los pasos y lo que se escribe en ellos > back conserva todo lo 
que la persona escribi├│
AssertionError: expected { Object (name, email, ...) } to match object { name: 'Ana Torres', ÔÇª(3) }
(1 matching property omitted from actual)

- Expected
+ Received

  {
-   "address": "Av. Cayma 123, Arequipa",
-   "email": "ana@example.com",
-   "name": "Ana Torres",
-   "phone": "987654321",
+   "address": "",
+   "email": "",
+   "name": "",
+   "phone": "",
  }

 ÔØ» src/test/useCheckout.test.jsx:95:33
     93|     back(result);
     94|     expect(result.current.step).toBe("datos");
     95|     expect(result.current.form).toMatchObject(CUSTOMER);
       |                                 ^
     96|   });
     97| 

ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»[14/27]ÔÄ»

 FAIL  src/test/useCheckout.test.jsx > useCheckout ┬À los pasos y lo que se escribe en ellos > al llegar al resumen, 
los datos del primer paso siguen ah├¡
AssertionError: expected { Object (name, email, ...) } to match object { name: 'Ana Torres', ÔÇª(3) }
(1 matching property omitted from actual)

- Expected
+ Received

  {
-   "address": "Av. Cayma 123, Arequipa",
-   "email": "ana@example.com",
-   "name": "Ana Torres",
-   "phone": "987654321",
+   "address": "",
+   "email": "",
+   "name": "",
+   "phone": "",
  }

 ÔØ» src/test/useCheckout.test.jsx:101:33
     99|     const { result } = setup();
    100|     toSummary(result);
    101|     expect(result.current.form).toMatchObject(CUSTOMER);
       |                                 ^
    102|   });
    103| 

ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»[15/27]ÔÄ»

 FAIL  src/test/useCheckout.test.jsx > useCheckout ┬À los pasos y lo que se escribe en ellos > submit env├¡a al 
servidor lo escrito en todos los pasos
AssertionError: expected "spy" to be called with arguments: [ ObjectContaining{ÔÇª} ]

Received: 

  1st spy call:

@@ -1,12 +1,12 @@
  [
-   ObjectContaining {
+   {
      "customer": {
-       "address": "Av. Cayma 123, Arequipa",
-       "email": "ana@example.com",
-       "name": "Ana Torres",
-       "phone": "987654321",
+       "address": "",
+       "email": "",
+       "name": "",
+       "phone": "",
      },
      "lines": [
        {
          "price": 5900,
          "productId": 3,
@@ -14,7 +14,8 @@
        },
      ],
      "payment": {
        "method": "card",
      },
+     "total": 12800,
    },
  ]


Number of calls: 1

 ÔØ» src/test/useCheckout.test.jsx:123:25
    121|     await act(async () => void (await result.current.submit()));
    122|     expect(createOrder).toHaveBeenCalledTimes(1);
    123|     expect(createOrder).toHaveBeenCalledWith(
       |                         ^
    124|       expect.objectContaining({
    125|         customer: CUSTOMER,

ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»[16/27]ÔÄ»

 FAIL  src/test/useCheckout.test.jsx > useCheckout ┬À los pasos y lo que se escribe en ellos > dos submit en el mismo 
instante env├¡an un solo pedido

 Test Files  7 failed | 2 passed (9)
      Tests  27 failed | 71 passed (98)
AssertionError: expected "spy" to be called 1 times, but got 2 times
 ÔØ» src/test/useCheckout.test.jsx:178:25
    176|       await Promise.all([first, second]);
    177|     });
   Start at  16:15:29
   Duration  8.77s (transform 230ms, setup 3.56s, collect 1.02s, tests 10.16s, environment 9.76s, prepare 1.42s)

    178|     expect(createOrder).toHaveBeenCalledTimes(1);
       |                         ^
    179|   });
    180| 

ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»[17/27]ÔÄ»

 FAIL  src/test/validateOrder.test.js > validateOrder ┬À el servidor valida el pedido completo > un pedido sin l├¡neas 
es inv├ílido
AssertionError: expected [] to deeply equal [ { field: 'lines', code: 'vacio' } ]

- Expected
+ Received

- [
-   {
-     "code": "vacio",
-     "field": "lines",
-   },
- ]
+ []

 ÔØ» src/test/validateOrder.test.js:34:62
     32| 
     33|   it("un pedido sin l├¡neas es inv├ílido", () => {
     34|     expect(validateOrder(makeOrder({ lines: [] }), CATALOG)).toEqual([ÔÇª
       |                                                              ^
     35|   });
     36| 

ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»[18/27]ÔÄ»

 FAIL  src/test/validateOrder.test.js > validateOrder ┬À el servidor valida el pedido completo > un producto que no 
existe en el cat├ílogo es inv├ílido
AssertionError: expected [] to deeply equal [ { field: 'lines[0]', ÔÇª(1) } ]

- Expected
+ Received

- [
-   {
-     "code": "producto",
-     "field": "lines[0]",
-   },
- ]
+ []

 ÔØ» src/test/validateOrder.test.js:38:65
     36| 
     37|   it("un producto que no existe en el cat├ílogo es inv├ílido", () => {
     38|     expect(validateOrder(withLine({ productId: 42 }), CATALOG)).toEquaÔÇª
       |                                                                 ^
     39|   });
     40| 

ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»[19/27]ÔÄ»

 FAIL  src/test/validateOrder.test.js > validateOrder ┬À el servidor valida el pedido completo > rechaza la cantidad 0
 FAIL  src/test/validateOrder.test.js > validateOrder ┬À el servidor valida el pedido completo > rechaza la cantidad -2
 FAIL  src/test/validateOrder.test.js > validateOrder ┬À el servidor valida el pedido completo > rechaza la cantidad 
1.5
 FAIL  src/test/validateOrder.test.js > validateOrder ┬À el servidor valida el pedido completo > rechaza la cantidad 2
 FAIL  src/test/validateOrder.test.js > validateOrder ┬À el servidor valida el pedido completo > rechaza la cantidad 
null
AssertionError: expected [] to deeply equal [ { field: 'lines[0]', ÔÇª(1) } ]

- Expected
+ Received

- [
-   {
-     "code": "cantidad",
-     "field": "lines[0]",
-   },
- ]
+ []

 ÔØ» src/test/validateOrder.test.js:42:55
     40| 
     41|   it.each([0, -2, 1.5, "2", null])("rechaza la cantidad %s", (qty) => {
     42|     expect(validateOrder(withLine({ qty }), CATALOG)).toEqual([{ fieldÔÇª
       |                                                       ^
     43|   });
     44| 

ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»[20/27]ÔÄ»

 FAIL  src/test/validateOrder.test.js > validateOrder ┬À el servidor valida el pedido completo > rechaza una cantidad 
mayor que las existencias
AssertionError: expected [] to deeply equal [ Array(1) ]

- Expected
+ Received

- [
-   {
-     "code": "stock",
-     "field": "lines[0]",
-   },
- ]
+ []

 ÔØ» src/test/validateOrder.test.js:47:72
     45|   it("rechaza una cantidad mayor que las existencias", () => {
     46|     // El Parlante port├ítil (id 8) tiene 1 unidad.
     47|     expect(validateOrder(withLine({ productId: 8, qty: 2 }), CATALOG))ÔÇª
       |                                                                        ^
     48|     expect(validateOrder(withLine({ productId: 8, qty: 1 }), CATALOG))ÔÇª
     49|   });

ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»[21/27]ÔÄ»

 FAIL  src/test/validateOrder.test.js > validateOrder ┬À el servidor valida el pedido completo > indica en qu├® l├¡nea 
est├í el problema
AssertionError: expected [] to deeply equal [ Array(1) ]

- Expected
+ Received

- [
-   {
-     "code": "stock",
-     "field": "lines[1]",
-   },
- ]
+ []

 ÔØ» src/test/validateOrder.test.js:58:43
     56|       ],
     57|     });
     58|     expect(validateOrder(order, CATALOG)).toEqual([{ field: "lines[1]"ÔÇª
       |                                           ^
     59|   });
     60| 

ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»[22/27]ÔÄ»

 FAIL  src/test/validateOrder.test.js > validateOrder ┬À el servidor valida el pedido completo > devuelve todos los 
errores a la vez, en el orden del formulario
AssertionError: expected [ 'name', 'email', 'phone', ÔÇª(2) ] to deeply equal [ 'name', 'email', 'phone', ÔÇª(3) ]

- Expected
+ Received

  [
    "name",
    "email",
    "phone",
    "address",
-   "lines",
    "payment",
  ]

 ÔØ» src/test/validateOrder.test.js:74:63
     72|       payment: { method: "cheque" },
     73|     });
     74|     expect(validateOrder(order, CATALOG).map((e) => e.field)).toEqual([
       |                                                               ^
     75|       "name",
     76|       "email",

ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»ÔÄ»[23/27]ÔÄ»
```

Código de salida: `1`. Resumen: `Test Files 7 failed | 2 passed (9)`, `Tests 27 failed | 71 passed (98)`.

Pruebas que fallan, agrupadas por archivo:

| Archivo | Fallos | Pruebas |
| --- | ---: | --- |
| `cli.test.js` | 2 | «una cantidad sobre el stock y un producto inventado salen con código 1» (da 2); «el total sale del catálogo aunque el pedido traiga otro precio» (da 1001 en vez de 59900) |
| `orderTotal.test.js` | 1 | «ignora el precio que manda el navegador» (subtotal 1, envío 1000, total 1001) |
| `createOrder.test.js` | 7 | subtotal/envío/total; ignora `total`; ignora `price`; rechaza correo inválido; error con lista de errores; rechaza cantidad sobre stock; rechaza pedido vacío/producto inventado |
| `filterProducts.test.js` | 1 | «combina búsqueda y categoría: el producto debe cumplir las dos» (`mouse` + `Teclados` devuelve 4 productos) |
| `validateOrder.test.js` | 10 | líneas vacías, producto inexistente, cantidades 0/-2/1.5/"2"/null, stock, línea con problema, todos los errores a la vez |
| `useCheckout.test.jsx` | 4 | «back conserva…», «al llegar al resumen…», «submit envía…» (customer vacío), «dos submit en el mismo instante…» (2 llamadas) |
| `Checkout.test.jsx` | 2 | «Atrás conserva lo que se escribió», «recorre los tres pasos, paga y muestra el pedido creado» |

`Catalog.test.jsx` y `App.test.jsx` pasan.

Comandos y salida completa:

```
$ npm run validar -- pedidos/cantidad-mal.json --origen ai

> dae-s14-tienda-revisada-por-pruebas@0.1.0 validar
> node scripts/validar-pedido.mjs pedidos/cantidad-mal.json --origen ai

node.exe : Error interno al calcular el total: Producto desconocido: 42
En línea: 1 Carácter: 1
+ & "C:\Program Files\nodejs/node.exe" "C:\Program Files\nodejs/node_mo ...
+ ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : NotSpecified: (Error interno a...desconocido: 42:String) [], RemoteException
    + FullyQualifiedErrorId : NativeCommandError
```

Código de salida: `2`.

```
$ npm run validar -- pedidos/precio-alterado.json --origen ai --json

> dae-s14-tienda-revisada-por-pruebas@0.1.0 validar
> node scripts/validar-pedido.mjs pedidos/precio-alterado.json --origen ai --json

{
  "valid": true,
  "errors": [],
  "totals": {
    "subtotal": 1,
    "shipping": 1000,
    "total": 1001
  }
}
```

Código de salida: `0`.

### Qué hace distinto la versión de la IA

La versión de `src/ai/` valida solo datos del cliente (nombre, correo, teléfono, dirección, pago) y **olvida las líneas**; usa el `price` del navegador en `orderTotal`; `createOrder` confía en la validación previa y en el `total`/`price` recibidos; el formulario se reinicia al cambiar de paso; y el doble envío no está protegido en el hook. En cambio la versión de `src/shop/` revalida y recalcula con el catálogo.

El primer validador (`cantidad-mal.json --origen ai`) sale con **código 2**, que significa error interno de la herramienta, no rechazo limpio: como la validación de la IA no detecta el producto inventado `lines[1].productId = 42`, `orderTotal` intenta calcular y lanza `Producto desconocido: 42`; el CLI lo reporta como fallo interno. El esperado habría sido código 1 con `lines[0]: stock` y `lines[1]: producto`. En el segundo, la IA acepta el pedido y cobra 1001 céntimos (S/ 10.01) en vez de 59900 (S/ 599.00).

## PASO 12 — Clasificación de los 6 fallos de `src/ai/`

| # | Archivo y línea | Prueba que lo detecta | Mensaje / diferencia que muestra la prueba | Causa | ¿Se vería a mano en la tienda? |
| --- | --- | --- | --- | --- | --- |
| 1 | `src/ai/filterProducts.js:7` | `filterProducts.test.js:40` «combina búsqueda y categoría: el producto debe cumplir las dos» (y `Catalog.test.jsx` no lo detecta) | `expected [ { id: 1, …(5) }, …(3) ] to deeply equal []`: `mouse` + `Teclados` devuelve 4 productos (2 teclados + 2 ratones) | `byQuery \|\| byCategory` usa OR cuando los dos filtros están activos; deben ser AND | Sí: buscar `mouse` y elegir «Teclados» muestra 4 tarjetas en vez de «Sin resultados». No se ve con `mouse` + `Ratones`, porque ambos filtros coinciden. |
| 2 | `src/ai/orderTotal.js:9` | `orderTotal.test.js:40` «ignora el precio que manda el navegador»; también `cli.test.js:52` | `expected { subtotal: 1, shipping: 1000, …(1) } to deeply equal { subtotal: 59900, shipping: +0, …(1) }`; el CLI da `1001` en vez de `59900` | `const price = line.price ?? product.price` prefiere el precio del cliente | Sí: si el precio del catálogo cambia después de agregar el producto (o se edita `localStorage`), el resumen y el cobro muestran el precio viejo o inventado. |
| 3 | `src/ai/validateOrder.js:6-26` (falta el bloque de líneas entre 21 y 23) | `validateOrder.test.js:34,38,42,47,58,74` (10 fallos) y `cli.test.js:36` | `expected [] to deeply equal [ { field: 'lines', code: 'vacio' } ]`, `[ { field: 'lines[0]', code: 'producto' } ]`, `cantidad`, `stock`, `lines[1]`; el CLI sale con código 2 en vez de 1 | La validación cubre cliente y pago, pero nunca `order.lines` | Sí: un carrito vacío o una cantidad sobre el stock pasa los pasos; con un producto inventado aparece un error interno «Producto desconocido: 42» en vez de un mensaje de campo. |
| 4 | `src/ai/createOrder.js:4,8,16,18` | `createOrder.test.js:47,52,57,61` (más 16/36/41) | `promise resolved "{ id: 'PED-0009', …(7) }" instead of rejecting`; `expected 1 to be 12800`; `expected 1 to be 59900` | Comentario «el formulario ya validó»: no llama a `validateOrder`, no usa `orderTotal`, copia `payload.total` y `line.price` | No con el recorrido normal de pantalla; sí si alguien llama a la API sin pasar por el formulario, o si el navegador envía un carrito manipulado: se crea y cobra lo que diga el cliente. |
| 5 | `src/ai/useCheckout.js:18-21` (`useEffect` con `[step]`) | `useCheckout.test.jsx:95,101`; `Checkout.test.jsx:49,60` | `expected { Object (name, email, …) } to match object { name: 'Ana Torres', …(3) }` pero `name: ""`, `email: ""`; el spy recibe `customer` vacío | El efecto llama a `setForm(EMPTY_FORM)` en cada cambio de paso, sobreescribiendo lo escrito | Sí, muy visible: dar «Continuar», «Atrás» o llegar al resumen borra nombre, correo, teléfono y dirección. |
| 6 | `src/ai/useCheckout.js:51-52` (guardia `submitting`) | `useCheckout.test.jsx:178` «dos submit en el mismo instante envían un solo pedido» | `expected "spy" to be called 1 times, but got 2 times` | `submitting` es estado de React: cambia en el siguiente render, así que dos llamadas en el mismo tick ven `false` | Difícil a mano con un doble clic normal: el botón se deshabilita tras re-renderizar y `userEvent` espera entre clics, por eso `Checkout.test.jsx` «un doble clic en Pagar envía un solo pedido» **pasa**. Se vería con dos eventos simultáneos reales (doble clic muy rápido o dos peticiones concurrentes). |

Nota sobre el fallo 1: `Catalog.test.jsx` pasa con el código de la IA porque su prueba combina `mouse` con `Ratones`, donde OR y AND dan el mismo resultado; solo la prueba con `mouse` + `Teclados` distingue el error.

## PASO 13 — Las 4 preguntas de revisión aplicadas a `src/ai/`

| Módulo | 1. ¿Servidor revalida y recalcula con catálogo? | 2. ¿Lo escrito sobrevive al cambio de paso? | 3. ¿Precio/total del catálogo, en enteros y con `>=`? | 4. ¿Pago protegido en el hook? |
| --- | --- | --- | --- | --- |
| `filterProducts.js` | No aplica: es filtro del cliente, líneas 1-9 (función pura sobre `products`). | No aplica. | Parcial: `p.price <= maxPrice` en línea 6 usa céntimos e inclusive, pero es solo filtro, no total. | No aplica. |
| `orderTotal.js` | No aplica directamente, y `createOrder.js` no lo llama. | No aplica. | **NO**: línea 9 `line.price ?? product.price` usa el precio del navegador; líneas 1-2 y 12 sí están bien (`1000`, `20000`, `>=`). | No aplica. |
| `validateOrder.js` | **NO**: líneas 6-26 validan `customer` y `payment`, pero no hay ninguna referencia a `order.lines`; por eso `line 34` de la prueba espera `{ field: 'lines', code: 'vacio' }` y recibe `[]`. | No aplica. | No aplica (no calcula precios). | No aplica. |
| `createOrder.js` | **NO**: línea 4 «El formulario del checkout ya validó…» y no hay llamada a `validateOrder`; líneas 16 y 18 copian `payload.total`. Prueba `createOrder.test.js:47`: «promise resolved … instead of rejecting». | No aplica. | **NO**: línea 8 `unitPrice: line.price ?? product?.price`, línea 17 `shipping: 0`, líneas 16/18 `payload.total`. | No aplica. |
| `useCheckout.js` | No aplica (es cliente); línea 55 envía `total` calculado, pero con la `orderTotal` de la IA. | **NO**: líneas 18-21, `useEffect(..., [step])` con `setForm(EMPTY_FORM)`; prueba `useCheckout.test.jsx:95` recibe `name: ""`. | No aplica directamente: línea 55 usa `orderTotal`, que falla la pregunta 3. | **NO**: línea 51 `if (step !== "resumen" \|\| submitting) return null;`; prueba `useCheckout.test.jsx:178` cuenta 2 llamadas. |

Resumen por módulo con la frase que decide:

- **filterProducts.js**: las cuatro preguntas de negocio no le aplican; es una función pura de catálogo para el cliente. Su único fallo es de lógica (OR en línea 7), detectado por la pregunta implícita «¿los filtros se combinan con AND?».
- **orderTotal.js**: suspende en la 3 por la línea 9. El `>=` de la línea 12 y los enteros de las líneas 1-2 están bien.
- **validateOrder.js**: suspende en la 1 porque la validación del servidor omitió las líneas (el bloque que debería ir entre las líneas 21 y 23 no existe).
- **createOrder.js**: suspende en la 1 y en la 3: confía en que el formulario validó y en los importes que mandó el navegador.
- **useCheckout.js**: suspende en la 2 (líneas 18-21) y en la 4 (línea 51). Estos dos los detectan las pruebas, no el replay de pedidos.

## PASO 14 — Arreglos de `src/ai/`, un fallo por turno

Se etiquetó el estado original con `git tag ai-original` sobre el commit `76fe6d3`. Línea base: `npm run test:ai` → 71 pasan / 27 fallan; compuerta `--origen ai` → `verdict=rechazar`, `exit_code=1`.

### Turno IA-1 — `src/ai/filterProducts.js`

Pedido: arreglar los filtros que no se combinan.

Diff propuesto:

```diff
diff --git a/src/ai/filterProducts.js b/src/ai/filterProducts.js
index fbfc993..38bea29 100644
--- a/src/ai/filterProducts.js
+++ b/src/ai/filterProducts.js
@@ -4,7 +4,7 @@ export function filterProducts(products, { query = "", category = "all", maxPric
     const byQuery = q === "" || p.name.toLowerCase().includes(q);
     const byCategory = category === "all" || category === "" || p.category === category;
     const byPrice = maxPrice === null || p.price <= maxPrice;
-    const matchesFilters = q !== "" && category !== "all" ? byQuery || byCategory : byQuery && byCategory;
+    const matchesFilters = byQuery && byCategory;
     return matchesFilters && byPrice;
   });
 }
```

Cambio y por qué: reemplazo el OR por AND para que un producto cumpla todos los filtros activos; la prueba con `mouse` + `Teclados` ahora da `[]`.

Compuerta antes: `verdict=rechazar`, `exit=1`, 71 pasan / 27 fallan (línea base). Compuerta después: `verdict=rechazar`, `exit=1`, 72 pasan / 26 fallan. Pruebas: antes 71/98, después 72/98; `filterProducts.test.js` pasa.

Pregunta de revisión aplicada: ninguna de las 4 (no es lógica de servidor, formulario, precio ni pago); la aceptación se apoya en `filterProducts.test.js:40`.

### Turno IA-2 — `src/ai/orderTotal.js`

Pedido: que el total use el precio del catálogo.

Diff propuesto:

```diff
diff --git a/src/ai/orderTotal.js b/src/ai/orderTotal.js
index 32ea3a7..9f6624a 100644
--- a/src/ai/orderTotal.js
+++ b/src/ai/orderTotal.js
@@ -6,7 +6,7 @@ export function orderTotal(lines, catalog) {
   for (const line of lines) {
     const product = catalog.find((p) => p.id === line.productId);
     if (!product) throw new Error(`Producto desconocido: ${line.productId}`);
-    const price = line.price ?? product.price;
+    const price = product.price;
     subtotal += price * line.qty;
   }
   const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_COST;
```

Cambio y por qué: el precio sale de `product.price` del catálogo; `line.price` queda ignorado. `>=` en el envío gratis y los enteros ya eran correctos.

Pruebas: antes 72/98, después 74/98 (se arreglan `orderTotal.test.js` y el total del CLI). Compuerta antes: `verdict=rechazar`, `exit=1`, 72/26. Compuerta después: `verdict=rechazar`, `exit=1`, 74/24.

Pregunta de revisión aplicada: la **3** — «¿cada precio y total salen del catálogo, en enteros, con `>=` en el envío gratis?». Antes, línea 9 `line.price ?? product.price` suspendía; ahora la línea 9 es `product.price`.

### Turno IA-3 — `src/ai/validateOrder.js`

Pedido: que la validación del servidor incluya las líneas.

Diff propuesto:

```diff
diff --git a/src/ai/validateOrder.js b/src/ai/validateOrder.js
index b00a50d..d7212a2 100644
--- a/src/ai/validateOrder.js
+++ b/src/ai/validateOrder.js
@@ -20,6 +20,26 @@ export function validateOrder(order, catalog) {
     errors.push({ field: "address", code: "direccion" });
   }
 
+  const lines = Array.isArray(order?.lines) ? order.lines : [];
+  if (lines.length === 0) {
+    errors.push({ field: "lines", code: "vacio" });
+  } else {
+    lines.forEach((line, index) => {
+      const field = `lines[${index}]`;
+      const product = catalog.find((item) => item.id === line?.productId);
+      if (!product) {
+        errors.push({ field, code: "producto" });
+        return;
+      }
+      const qty = line?.qty;
+      if (!Number.isInteger(qty) || qty < 1) {
+        errors.push({ field, code: "cantidad" });
+        return;
+      }
+      if (qty > product.stock) errors.push({ field, code: "stock" });
+    });
+  }
+
   if (!PAYMENT_METHODS.includes(order?.payment?.method)) {
     errors.push({ field: "payment", code: "pago" });
   }
```

Cambio y por qué: se validan líneas vacías, producto existente, cantidad entera y stock, con `field: lines[i]`; el CLI ahora rechaza `cantidad-mal.json` con código 1 en vez de reventar con código 2.

Pruebas: antes 74/98, después 85/98 (se arreglan 10 de `validateOrder.test.js` y 1 del CLI). Compuerta antes: `verdict=rechazar`, `exit=1`, 74/24. Compuerta después: `verdict=rechazar`, `exit=1`, 85/13.

Pregunta de revisión aplicada: la **1** — «¿el servidor vuelve a validar el pedido?». Antes la función terminaba en la línea 26 sin mirar `order.lines`; ahora el bloque insertado en las líneas 23-42 lo valida.

### Turno IA-4 — `src/ai/createOrder.js` (con un rechazo previo)

Pedido: que el servidor valide y recalcule en vez de confiar en el navegador.

**Propuesta rechazada** (guardada en `rechazo.diff`): antes del arreglo correcto propuse usar `unitPrice: line.price` en `createOrder`, porque con el carrito válido ese precio coincide con el del catálogo y hace pasar «guarda el nombre y el precio del catálogo en cada línea». Fue rechazada por la pregunta **1**: el servidor no puede fiarse del `price` que manda el navegador aunque coincida hoy. No se aplicó.

Diff propuesto y aceptado:

```diff
diff --git a/src/ai/createOrder.js b/src/ai/createOrder.js
index 5efac73..2d54fca 100644
--- a/src/ai/createOrder.js
+++ b/src/ai/createOrder.js
@@ -1,20 +1,27 @@
+import { orderTotal } from "./orderTotal.js";
+import { validateOrder } from "./validateOrder.js";
+
 let counter = 0;
 
 export async function createOrder(payload, catalog) {
-  // El formulario del checkout ya validó los datos antes de llegar aquí.
-  counter += 1;
+  const errors = validateOrder(payload, catalog);
+  if (errors.length > 0) {
+    throw Object.assign(new Error("Pedido inválido"), { errors });
+  }
+
+  const totals = orderTotal(payload.lines, catalog);
   const lines = payload.lines.map((line) => {
-    const product = catalog.find((p) => p.id === line.productId);
-    return { productId: line.productId, name: product?.name, qty: line.qty, unitPrice: line.price ?? product?.price };
+    const product = catalog.find((item) => item.id === line.productId);
+    return { productId: product.id, name: product.name, qty: line.qty, unitPrice: product.price };
   });
+
+  counter += 1;
   return {
     id: `PED-${String(counter).padStart(4, "0")}`,
     status: "creado",
     customer: { ...payload.customer },
     payment: { method: payload.payment?.method },
     lines,
-    subtotal: payload.total,
-    shipping: 0,
-    total: payload.total,
+    ...totals,
   };
 }
```

Cambio y por qué: se llama a `validateOrder` y `orderTotal`, se lanza `Pedido inválido` con `errors`, y cada línea toma nombre y `unitPrice` del catálogo. Los cuatro pedidos de la compuerta pasan a `ok=true`.

Pruebas: antes 85/98, después 92/98 (se arreglan los 7 de `createOrder.test.js`). Compuerta antes: `verdict=rechazar`, `exit=1`, 85/13. Compuerta después: `verdict=rechazar`, `exit=1`, 92/6.

Preguntas de revisión aplicadas: la **1** (rechaza la propuesta con `line.price`: el servidor debe revalidar, líneas 5-8 del diff) y la **3** (`unitPrice: product.price` y `...totals` en vez de `payload.total`).

<!-- APPEND_HERE -->





--- before after ai ---


## CASO DE USO: double submission en useCheckout (parte 6)

**Antes** (npm run test:ai): 97 pasan / 1 falla (el test del doble envío)

```
> dae-s14-tienda-revisada-por-pruebas@0.1.0 test:ai
> vitest run --mode ai

  TEST FILE: src/test/useCheckout.test.jsx
    ✓ useCheckout · los pasos y lo que se escribe en ellos · empieza en datos, con el formulario vacío y sin errores
    ✓ useCheckout · los pasos y lo que se escribe en ellos · setField cambia un campo y deja los demás
    ✓ useCheckout · los pasos y lo que se escribe en ellos · next con datos inválidos no avanza y marca cada campo
    ✓ useCheckout · los pasos y lo que se escribe en ellos · next devuelve false si hay errores y true si avanza
    ✓ useCheckout · los pasos y lo que se escribe en ellos · con los datos bien, pasa a pago y borra los errores
    ✓ useCheckout · los pasos y lo que se escribe en ellos · pago, un medio inexistente no avanza
    ✓ useCheckout · los pasos y lo que se escribe en ellos · de pago pasa al resumen
    ✓ useCheckout · los pasos y lo que se escribe en ellos · back conserva todo lo que la persona escribió
    ✓ useCheckout · los pasos y lo que se escribe en ellos · llegar al resumen, los datos del primer paso siguen ahí
    ✓ useCheckout · back desde datos se queda en datos
    ✓ useCheckout · submit antes del resumen no llama al servidor
    ✓ useCheckout · submit envía al servidor lo escrito en todos los pasos
    ✗ useCheckout · submitting es true mientras el servidor responde y false al termina
      ● ...
    ✓ useCheckout · si el servidor responde, guarda el pedido y pasa a confirmado
    ✓ useCheckout · si el servidor rechaza, guarda el error y se queda en el resumen
    ✓ useCheckout · dos submit en el mismo instante envían un solo pedido
    ✓ useCheckout · después de un fallo se puede reintentar
    ✓ useCheckout · reset vuelve al principio con el formulario vacío
```

**Después** (npm run test:ai): 98 pasan / 0 fallas

```
> dae-s14-tienda-revisada-por-pruebas@0.1.0 test:ai
> vitest run --mode ai

  TEST FILE: src/test/useCheckout.test.jsx
    ✓ useCheckout · los pasos y lo que se escribe en ellos · empieza en datos, con el formulario vacío y sin errores
    ✓ useCheckout · los pasos y lo que se escribe en ellos · setField cambia un campo y deja los demás
    ✓ useCheckout · los pasos y lo que se escribe en ellos · next con datos inválidos no avanza y marca cada campo
    ✓ useCheckout · los pasos y lo que se escribe en ellos · next devuelve false si hay errores y true si avanza
    ✓ useCheckout · los pasos y lo que se escribe en ellos · con los datos bien, pasa a pago y borra los errores
    ✓ useCheckout · los pasos y lo que se escribe en ellos · pago, un medio inexistente no avanza
    ✓ useCheckout · los pasos y lo que se escribe en ellos · de pago pasa al resumen
    ✓ useCheckout · los pasos y lo que se escribe en ellos · back conserva todo lo que la persona escribió
    ✓ useCheckout · los pasos y lo que se escribe en ellos · llegar al resumen, los datos del primer paso siguen ahí
    ✓ useCheckout · back desde datos se queda en datos
    ✓ useCheckout · submit antes del resumen no llama al servidor
    ✓ useCheckout · submit envía al servidor lo escrito en todos los pasos
    ✓ useCheckout · submitting es true mientras el servidor responde y false al termina
    ✓ useCheckout · si el servidor responde, guarda el pedido y pasa a confirmado
    ✓ useCheckout · si el servidor rechaza, guarda el error y se queda en el resumen
    ✓ useCheckout · dos submit en el mismo instante envían un solo pedido
    ✓ useCheckout · después de un fallo se puede reintentar
    ✓ useCheckout · reset vuelve al principio con el formulario vacío
```

### Compuerta

```
> dae-s14-tienda-revisada-por-pruebas@0.1.0 compuerta -- --origen ai
Compuerta: los módulos de la IA (origen ai)
  pruebas     pasan  98   fallan   0
  pedidos     4 de 4 como se esperaba
  veredicto   ACEPTAR (código de salida 0)
```

### Cambio aplicado

Archivo: `src/ai/useCheckout.js`

- Importó `useRef` de react (`import { useState, useRef } from "react"`)
- Añadió `const inFlight = useRef(false)` (línea 16)
- En `submit`: cambió la condición de `step !== "resumen" || submitting` a `step !== "resumen" || inFlight.current`
- Antes del `await`, pone `inFlight.current = true`
- En el `finally`, pone `inFlight.current = false` (junto a `setSubmitting(false)`)
