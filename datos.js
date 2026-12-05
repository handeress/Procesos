// F0 · datos de muestra (05/12/2026). En la F1 pasan a Bitacora-datos/procesos/ y se sincronizan.
// Días y plazos de pedido marcados est:true son estimados sin verificar; el resto sale de Decisiones (Suesca).
const QUIEN = {
  yo:{t:'Yo',c:'#5b4a3a'}, cuadrilla:{t:'Oficial + ayudante',c:'#3f6e8c'}, carpintero:{t:'Carpintero + ayudante',c:'#7a5a2e'},
  soldador:{t:'Soldador',c:'#8c3f3f'}, proveedor:{t:'Proveedor',c:'#4f7a4a'}, claude:{t:'Claude',c:'#6b5b8c'}
};
const DONDE = {oficina:'🖥 Oficina', taller:'🔧 Taller', obra:'🏗 Obra', proveedor:'🚚 Proveedor'};
const FAMILIAS = ['Cimentación','Estructura en madera','Carpintería','Metal','Muebles','Instalaciones','Acabados'];
const PROCESOS = [
{id:'deck-teca', nombre:'Deck de teca sobre pilotes de eucalipto', familia:'Estructura en madera', unidad:'m²', base:'Deck Suesca 2,00 × 2,50 (V3)',
 pasos:[
  {t:'Replantear pilotes y niveles', q:'yo', d:'obra', dias:0.5, est:true, herr:['Nivel de manguera','Cinta','Estacas e hilo']},
  {t:'Excavar y fundir dados Ø20 × 15', q:'cuadrilla', d:'obra', dias:0.5, dep:[1], mat:['Cemento','Arena','Gravilla'], herr:['Palín','Pala','Balde'], nota:'Concreto a mano si no hay trompo'},
  {t:'Cortar e inmunizar puntas de pilotes', q:'carpintero', d:'taller', dias:1, est:true, mat:['Eucalipto inmunizado Ø10–12','Emulsión asfáltica'], herr:['Sierra circular','Brocha']},
  {t:'Plantar pilotes a plomo y nivelar cabezas', q:'carpintero', d:'obra', dias:1, est:true, dep:[2,3], herr:['Nivel','Plomada']},
  {t:'Vigas y brazos con pernos', q:'carpintero', d:'obra', dias:1.5, est:true, dep:[4], mat:['Pino 4×8','Varilla roscada 1/2"','Tuercas y arandelas 1/2"'], herr:['Taladro','Broca 1/2" larga','Llaves']},
  {t:'Viguetas cada 41 cm', q:'carpintero', d:'obra', dias:1, est:true, dep:[5], mat:['Pino 4×8','Tirafondos']},
  {t:'Piso de teca 1,8 cm, juntas 7 mm', q:'carpintero', d:'obra', dias:1.5, est:true, dep:[6], mat:['Teca 2,50 m','Tornillo inox'], herr:['Atornillador','Broca avellanadora','Separadores 7 mm']},
  {t:'Baranda (si lleva)', q:'carpintero', d:'obra', dias:1, est:true, dep:[7]},
  {t:'Sellar y aceitar', q:'carpintero', d:'obra', dias:0.5, est:true, dep:[7], mat:['Sellador / aceite de teca']}],
 compras:[{m:'Teca 2,50 m', antes:8, paso:7, prov:'Pisos & Maderas', est:true},{m:'Eucalipto inmunizado', antes:5, paso:3, est:true},{m:'Tornillo inox', antes:2, paso:7, est:true}]},
{id:'platinas', nombre:'Platinas y anclajes metálicos', familia:'Metal', unidad:'juego', base:'Torre calentador y portón Suesca',
 pasos:[
  {t:'Medir pernos y bordes en obra', q:'yo', d:'obra', dias:0.2, herr:['Cinta','Escuadra']},
  {t:'Plano de corte de platinas', q:'claude', d:'oficina', dias:0.1, dep:[1], nota:'Huecos acotados desde los bordes; piezas separadas'},
  {t:'Corte con huecos', q:'proveedor', d:'proveedor', dias:2, est:true, dep:[2], mat:['Platina 3/16" cortada con huecos'], nota:'Ferrecortes Abella; precio por tamaño en Gestión'},
  {t:'Soldar base y ala', q:'soldador', d:'taller', dias:0.5, dep:[3], mat:['Soldadura 6013'], herr:['Soldador inverter','Pulidora']},
  {t:'Galvanizado en caliente', q:'proveedor', d:'proveedor', dias:5, est:true, dep:[4]},
  {t:'Perforar concreto y pernos con epóxico', q:'cuadrilla', d:'obra', dias:0.5, dep:[1], mat:['Varilla roscada 1/2"','Epóxico de anclaje'], herr:['Rotomartillo','Broca concreto'], nota:'Mínimo 8 cm al borde; curado 24 h'},
  {t:'Instalar platinas y apretar', q:'cuadrilla', d:'obra', dias:0.3, dep:[5,6]}],
 compras:[{m:'Epóxico de anclaje', antes:1, paso:6, est:true}]},
{id:'ventana-madera', nombre:'Ventana en madera con vidrio de obra', familia:'Carpintería', unidad:'und', base:'Vidrios Suesca (26 vidrios)',
 pasos:[
  {t:'Medir huecos de obra', q:'yo', d:'obra', dias:0.3, herr:['Cinta','Libreta'], nota:'Prevalece obra sobre Revit'},
  {t:'Listado de corte: hueco − 0,5 cm por lado', q:'claude', d:'oficina', dias:0.1, dep:[1]},
  {t:'Pedir vidrios a la fábrica', q:'proveedor', d:'proveedor', dias:5, est:true, dep:[2], mat:['Vidrio 5 mm claro','Laminado 3+3']},
  {t:'Fabricar pisavidrios', q:'carpintero', d:'taller', dias:1, est:true, dep:[1], mat:['Listón de madera']},
  {t:'Transportar vidrios', q:'yo', d:'obra', dias:0.5, dep:[3], nota:'Transporte por cuenta de la obra'},
  {t:'Instalar con calzos y silicona; pisavidrio', q:'cuadrilla', d:'obra', dias:1, est:true, dep:[4,5], mat:['Calzos','Silicona']},
  {t:'Sellar exterior y limpiar', q:'cuadrilla', d:'obra', dias:0.3, dep:[6]}],
 compras:[{m:'Silicona', antes:1, paso:6, est:true}]},
{id:'closet-melamina', nombre:'Closet en melamina', familia:'Muebles', unidad:'und', base:'Closet Suesca',
 pasos:[
  {t:'Medir el hueco', q:'yo', d:'obra', dias:0.2},
  {t:'Diseño, despiece y plano de armado', q:'claude', d:'oficina', dias:0.3, dep:[1]},
  {t:'Corte y canteo', q:'proveedor', d:'proveedor', dias:4, est:true, dep:[2], mat:['Melamina 15 mm','Canto rígido'], nota:'Disalco o Madecentro, cada uno con su formato'},
  {t:'Comprar herrajes', q:'yo', d:'proveedor', dias:1, dep:[2], mat:['Bisagras','Correderas','Manijas']},
  {t:'Prearmado en taller', q:'carpintero', d:'taller', dias:1, est:true, dep:[3,4]},
  {t:'Transporte y armado en obra', q:'carpintero', d:'obra', dias:1, est:true, dep:[5]},
  {t:'Ajustar puertas y cajones', q:'carpintero', d:'obra', dias:0.5, dep:[6], nota:'Holguras con el listado de corte, no con Revit'}],
 compras:[{m:'Herrajes', antes:3, paso:4, est:true}]},
{id:'metal-rolado', nombre:'Estructura metálica rolada', familia:'Metal', unidad:'und', base:'Banca y mesa de la fogata Suesca',
 pasos:[
  {t:'Planos de piezas y de rolado', q:'claude', d:'oficina', dias:0.3, nota:'Radios al eje vs exteriores: aclararlo en la orden'},
  {t:'Comprar tubo en barras de 6 m', q:'yo', d:'proveedor', dias:1, dep:[1], mat:['Tubo cuadrado 1" cal 18','Tubo 1½" cal 18','Tubo redondo 1"']},
  {t:'Rolado de barras completas', q:'proveedor', d:'proveedor', dias:3, est:true, dep:[2]},
  {t:'Cortar y soldar en taller', q:'soldador', d:'taller', dias:2, est:true, dep:[3], herr:['Tronzadora','Soldador inverter']},
  {t:'Pintar (anticorrosivo y alta temperatura)', q:'soldador', d:'taller', dias:1, est:true, dep:[4], mat:['Anticorrosivo','Pintura alta temperatura']},
  {t:'Dados de concreto con varilla roscada', q:'cuadrilla', d:'obra', dias:0.5, mat:['Cemento','Arena','Gravilla','Varilla roscada 3/8"']},
  {t:'Montar y nivelar en obra', q:'cuadrilla', d:'obra', dias:1, dep:[5,6]},
  {t:'Instalar listones de teca', q:'carpintero', d:'obra', dias:1, est:true, dep:[7], mat:['Teca listones 50 cm','Tornillo inox']}],
 compras:[{m:'Tubo para rolar', antes:1, paso:2, est:true},{m:'Teca listones', antes:8, paso:8, est:true}]}
];
