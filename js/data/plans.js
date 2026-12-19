// HYBRID HABITS — js/data/plans.js
const nutritionPlan = {
  B: { name:"Opción B: Mixta / Full", sub:"Incluye carne magra. Estándar recomendado.", total:{kcal:2160,pro:133,car:210,fat:68}, meals:[
    { title:"Desayuno", time:"Post-despertar", items:[
      {name:"Huevos enteros",amount:"3 unidades",kcal:210,detail:"Revueltos o cocidos"},
      {name:"Pan salvado",amount:"60g",kcal:150,detail:"2 rebanadas, tostado"},
      {name:"Banana",amount:"50g",kcal:45,detail:"½ unidad"}], macros:{kcal:405,pro:30,car:38,fat:21}},
    { title:"Almuerzo", time:"Carga principal", items:[
      {name:"Carne magra",amount:"150g",kcal:240,detail:"Pechuga, lomo o cerdo magro. Peso YA COCIDO"},
      {name:"Arroz",amount:"200g",kcal:260,detail:"Peso YA COCIDO (blanco o integral)"},
      {name:"Verduras mixtas",amount:"150g",kcal:50,detail:"Peso YA COCIDO"},
      {name:"Aceite",amount:"5g",kcal:45,detail:"1 cucharadita"}], macros:{kcal:595,pro:45,car:60,fat:11}},
    { title:"Snack", time:"Pre-entreno", items:[
      {name:"Yogur natural",amount:"300g",kcal:180,detail:"Sin azúcar"},
      {name:"Hojuelas de maíz",amount:"40g",kcal:150,detail:"Sin azúcar añadida"},
      {name:"Manzana",amount:"150g",kcal:80,detail:"1 unidad mediana"}], macros:{kcal:410,pro:13,car:55,fat:6}},
    { title:"Cena", time:"Recuperación", items:[
      {name:"Huevos enteros",amount:"3 unidades",kcal:210,detail:""},
      {name:"Pasta integral",amount:"200g",kcal:280,detail:"Peso YA COCIDA"},
      {name:"Lentejas",amount:"100g",kcal:120,detail:"Peso YA COCIDO"},
      {name:"Verduras",amount:"150g",kcal:50,detail:"Peso YA COCIDO"},
      {name:"Aceite",amount:"10g",kcal:90,detail:"2 cucharaditas"}], macros:{kcal:750,pro:45,car:57,fat:30}}
  ]},
  A: { name:"Opción A: Económica", sub:"Base huevo + lentejas. Máximo ahorro.", total:{kcal:2150,pro:119,car:218,fat:74}, meals:[
    { title:"Desayuno", time:"Post-despertar", items:[
      {name:"Huevos enteros",amount:"3 unidades",kcal:210,detail:"Revueltos o cocidos"},
      {name:"Pan salvado",amount:"60g",kcal:150,detail:"2 rebanadas, tostado"},
      {name:"Banana",amount:"50g",kcal:45,detail:"½ unidad"}], macros:{kcal:405,pro:30,car:38,fat:21}},
    { title:"Almuerzo", time:"Carga principal", items:[
      {name:"Huevos enteros",amount:"3 unidades",kcal:210,detail:""},
      {name:"Lentejas",amount:"150g",kcal:180,detail:"Peso YA COCIDO"},
      {name:"Arroz",amount:"150g",kcal:195,detail:"Peso YA COCIDO"},
      {name:"Verduras mixtas",amount:"150g",kcal:50,detail:"Peso YA COCIDO"},
      {name:"Aceite",amount:"5g",kcal:45,detail:"1 cucharadita"}], macros:{kcal:680,pro:38,car:65,fat:26}},
    { title:"Snack", time:"Pre-entreno", items:[
      {name:"Yogur natural",amount:"300g",kcal:180,detail:"Sin azúcar"},
      {name:"Hojuelas de maíz",amount:"40g",kcal:150,detail:"Sin azúcar añadida"},
      {name:"Manzana",amount:"150g",kcal:80,detail:"1 unidad mediana"}], macros:{kcal:410,pro:13,car:55,fat:6}},
    { title:"Cena", time:"Recuperación", items:[
      {name:"Huevos enteros",amount:"3 unidades",kcal:210,detail:""},
      {name:"Lentejas",amount:"150g",kcal:180,detail:"Peso YA COCIDO"},
      {name:"Papa",amount:"200g",kcal:170,detail:"Peso YA COCIDA"},
      {name:"Verduras",amount:"150g",kcal:50,detail:"Peso YA COCIDO"},
      {name:"Aceite",amount:"5g",kcal:45,detail:"1 cucharadita"}], macros:{kcal:655,pro:38,car:60,fat:21}}
  ]}
};

const ICONS = { basquet:"#i-ball", calistenia:"#i-barbell", casa:"#i-home", enfoque:"#i-target", encendido:"#i-zap", mantenimiento:"#i-shield", rec:"#i-lightbulb" };

const routine = {
  1:[{key:"casa",block:"Movilidad",sub:"Preparación articular",meta:"6 min",type:"normal",items:["Movilidad general (rodillas, caderas, hombros, muñecas, tobillos)"]},
     {key:"basquet",block:"Básquet",sub:"Habilidad + tiro",meta:"30 min",type:"normal",items:["10' Handles estático","10' Transición + doble paso","10' Tiro mecánica"]},
     {key:"encendido",block:"Encendido",sub:"Potencia total",meta:"6 min",type:"normal",items:["Cuerda (3x 40 seg)","Burpees completos (3x 3)"]},
     {key:"calistenia",block:"Calistenia",sub:"Tirón vertical + MU",meta:"30 min",type:"normal",counts:true,items:["Transición MU con salto (3x 1, sostén arriba)","Pull-ups explosivas (4x 2-3, pecho a la barra)","Pull-ups negativas (3x 3, bajar en 4 seg)","Dips en barra alta (3x 4-5)","TTB: Hanging Knee Raises (3x 8)","Hollow hold (3x 20 seg)"]},
     {key:"enfoque",block:"Enfoque",sub:"MU y codos",meta:"Seguridad",type:"focus",items:["Transición MU y pull-ups explosivas. Nunca al fallo. Si hay dolor de codo, solo negativas lentas."]}],
  2:[{key:"casa",block:"Movilidad",sub:"Preparación articular",meta:"6 min",type:"normal",items:["Movilidad general (rodillas, caderas, hombros, muñecas, tobillos)"]},
     {key:"basquet",block:"Básquet",sub:"Velocidad + pies",meta:"30 min",type:"normal",items:["10' Agilidad / Pies","10' Sprints cortos (recuperar caminando)","10' Tiro estático"]},
     {key:"encendido",block:"Encendido",sub:"Activación unilateral",meta:"6 min",type:"normal",items:["Cuerda (4x 45 seg)","Jumping lunges (2x 6)"]},
     {key:"calistenia",block:"Calistenia",sub:"Empuje + pierna",meta:"30 min",type:"normal",counts:true,items:["Dips en paralelas (3x 5-7, sin rebote)","Push-ups libres (3x 6-10, pausa abajo)","Flexiones con pies en barra baja (3x 6-10)","Sentadillas búlgaras (3x 8, bajar 3 seg)","Calf raises (3x 12)","TTB: Tope técnico (1x 8)","TTB: Descenso al 50% (1x 4)"]},
     {key:"enfoque",block:"Enfoque",sub:"Empuje y rodillas",meta:"Seguridad",type:"focus",items:["Empuje y pierna. Las búlgaras aíslan el cuádriceps sin comprimir la rodilla."]}],
  3:[{key:"casa",block:"Movilidad",sub:"Preparación articular",meta:"6 min",type:"normal",items:["Movilidad general (rodillas, caderas, hombros, muñecas, tobillos)"]},
     {key:"basquet",block:"Básquet",sub:"Resistencia en cancha",meta:"30 min",type:"normal",items:["10' Handles bajo presión","10' Circuito 5 posiciones + rebote","10' Tiro a 3 distancias"]},
     {key:"encendido",block:"Encendido",sub:"Solo cuerda",meta:"4 min",type:"normal",items:["Cuerda (4x 45 seg)"]},
     {key:"calistenia",block:"Calistenia",sub:"Chin-ups + blindaje",meta:"30 min",type:"normal",counts:true,items:["Chin-ups (3x 5, deja 1-2 en recámara)","Australian en barra baja (3x 8-10, 2 seg arriba)","Fondos en barra recta (2x 6)","Sentadilla estática con puntillas (3x 40 seg)","Tibialis raises (2x 15)","TTB: Negatividades lentas (3x 5)","Colgado pasivo (2x 30 seg)"]},
     {key:"enfoque",block:"Enfoque",sub:"Día moderado",meta:"Seguridad",type:"focus",items:["Chin-ups y blindaje. Día barato a propósito: sin potencia y sin llegar al fallo."]}],
  4:[{key:"casa",block:"Movilidad",sub:"Preparación articular",meta:"6 min",type:"normal",items:["Movilidad general (rodillas, caderas, hombros, muñecas, tobillos)"]},
     {key:"basquet",block:"Básquet",sub:"Handles + tiro",meta:"30 min",type:"normal",items:["10' Handles bote alto","10' 1c1 suave","10' Tiro a distancias"]},
     {key:"encendido",block:"Encendido",sub:"Solo cuerda",meta:"4 min",type:"normal",items:["Cuerda (4x 45 seg)"]},
     {key:"calistenia",block:"Calistenia",sub:"Tirón + grip",meta:"30 min",type:"normal",counts:true,items:["Pull-ups pronas (3x 5-8, técnico)","Chin-ups negativas (3x 3, bajar en 4 seg)","Australian en barra baja (3x 8)","Fondos en barra recta (2x 6)","Grip: Colgado activo (3x 25 seg)","L-Sit en barra (3x 15 seg)","TTB: Escalera 1-2-3-4-3-2-1 (1x 1 ronda)"]},
     {key:"enfoque",block:"Enfoque",sub:"Grip y muñecas",meta:"Seguridad",type:"focus",items:["Tirón y grip. Cero burpees hoy: las muñecas ya trabajan bastante."]}],
  5:[{key:"casa",block:"Movilidad",sub:"Preparación articular",meta:"6 min",type:"normal",items:["Movilidad general (rodillas, caderas, hombros, muñecas, tobillos)"]},
     {key:"basquet",block:"Básquet",sub:"Tiro cansado",meta:"30 min",type:"normal",items:["10' Handles","10' Transición + finalización","10' Tiro cansado (aterrizaje 2 pies)"]},
     {key:"encendido",block:"Encendido",sub:"Activación bilateral",meta:"6 min",type:"normal",items:["Cuerda (3x 40 seg)","Jumping lunges (2x 6)"]},
     {key:"calistenia",block:"Calistenia",sub:"Empuje + pierna unilateral",meta:"30 min",type:"normal",counts:true,items:["Repaso MU: Transición asistida (3x 1, sostén arriba)","Chin-ups (2x 4, técnico)","Dips en paralelas (3x 6-8)","Búlgaras con pausa (3x 6, bajar 3 seg)","Nordic anclado en barra (3x 4, solo bajada)","TTB: Tope técnico (1x 8)"]},
     {key:"enfoque",block:"Enfoque",sub:"Cierre de semana",meta:"Seguridad",type:"focus",items:["Repaso de MU fresco y pierna unilateral. Forma perfecta antes que número."]}],
  6:[{key:"casa",block:"Casa",sub:"Recuperación activa",meta:"Descanso",type:"normal",items:["Caminar, movilidad suave"]},
     {key:"rutcasa",block:"Rutina Casa",sub:"Core & movilidad",meta:"15 min",type:"normal",items:["Gato-Vaca (1 min)","Bird-Dog (3x 8 c/lado, 3s pausa)","Puente de Glúteos (3x 15, 2s pausa)","Superman Hollow (3x 10)","Flexiones (3x 6-10)"]},
     {key:"enfoque",block:"Enfoque",sub:"Zona lumbo-pélvica",meta:"Seguridad",type:"focus",items:["Blindaje Lumbar Baja. Fortalece la zona sacra/glútea sin comprimir la columna."]}],
  7:[{key:"casa",block:"Casa",sub:"Recuperación activa",meta:"Descanso",type:"normal",items:["Caminar, movilidad suave"]},
     {key:"rutcasa",block:"Rutina Casa",sub:"Core & movilidad",meta:"15 min",type:"normal",items:["Gato-Vaca (1 min)","Bird-Dog (3x 8 c/lado, 3s pausa)","Puente de Glúteos (3x 15, 2s pausa)","Superman Hollow (3x 10)","Flexiones (3x 6-10)"]},
     {key:"enfoque",block:"Enfoque",sub:"Zona lumbo-pélvica",meta:"Seguridad",type:"focus",items:["Blindaje Lumbar Baja. Fortalece la zona sacra/glútea sin comprimir la columna."]}]
};

const encendidoLite = {key:"encendido",block:"Encendido",sub:"Solo cuerda",meta:"3 min",type:"normal",items:["Cuerda (3x 40 seg)"]};
const mantenimientoBlock = {key:"mantenimiento",block:"Mantenimiento",sub:"Cierre articular",meta:"4 min",type:"normal",items:["Colgado pasivo (2x 30 seg)","TTB técnico: Knee Raises (2x 6)"]};

/* Full body de emergencia para sábados y domingos en modo Smart */
const weekendFullBody = {key:"calistenia",block:"Full Body · Emergencia",sub:"Tirón + empuje + pierna",meta:"20 min",type:"normal",counts:true,items:[
  "Pull-ups o Australian (3x 5-8, técnico)",
  "Push-ups libres (3x 8-12, pausa 1-2 seg abajo)",
  "Búlgaras (2x 8 c/pierna, bajar 3 seg)",
  "Fondos en barra recta o Dips (2x 6-8)",
  "TTB: Knee Raises (2x 8) + Hollow (2x 20 seg)"
]};

const weekendFocus = {key:"enfoque",block:"Enfoque",sub:"Día libre",meta:"Seguridad",type:"focus",items:["Full body compacto para los días que te salís de la rutina. Cubre tirón, empuje, pierna y core en 20 minutos. Sin saltos, sin fallo."]}

const shortCalistenia = {
  1:[{key:"calistenia",block:"Calistenia",sub:"Tirón vertical + MU",meta:"18 min",type:"normal",counts:true,items:["Transición MU con salto (2x 1, sostén arriba)","Pull-ups explosivas (2x 2, pecho a la barra)","Pull-ups negativas (2x 3, bajar en 4 seg)","Fondos en barra recta (2x 6)","TTB: Knee Raises (2x 8)"]}],
  2:[{key:"calistenia",block:"Calistenia",sub:"Empuje + pierna",meta:"18 min",type:"normal",counts:true,items:["Dips en paralelas (2x 5-6)","Push-ups libres (2x 8, pausa abajo)","Sentadillas búlgaras (2x 6, bajar 3 seg)","Calf raises (2x 12)","TTB: Tope técnico (1x 8)"]}],
  3:[{key:"calistenia",block:"Calistenia",sub:"Chin-ups + blindaje",meta:"18 min",type:"normal",counts:true,items:["Chin-ups (2x 4, deja 1-2 en recámara)","Australian en barra baja (2x 8)","Fondos en barra recta (2x 6)","Sentadilla estática con puntillas (2x 40 seg)","TTB: Negatividades lentas (2x 5)"]}],
  4:[{key:"calistenia",block:"Calistenia",sub:"Tirón + grip",meta:"18 min",type:"normal",counts:true,items:["Pull-ups pronas (2x 5-6, técnico)","Chin-ups negativas (2x 3)","Grip: Colgado activo (2x 25 seg)","Fondos en barra recta (2x 6)","TTB: Escalera 1-2-3-2-1 (1x 1 ronda)"]}],
  5:[{key:"calistenia",block:"Calistenia",sub:"Empuje + pierna",meta:"18 min",type:"normal",counts:true,items:["Repaso MU: Transición asistida (2x 1)","Dips en paralelas (2x 6)","Búlgaras con pausa (2x 6)","Nordic anclado (2x 3, solo bajada)","TTB: Tope técnico (1x 6)"]}]
};

const PLAN_ORDER = ["full","fixed3","smart"];
const PLAN_META = {
  full:  { label:"5 días", sub:"Calistenia completa los 5 días", icon:"#i-zap" },
  fixed3:{ label:"3 fijos", sub:"Barra LUN-MIÉ-VIE · resto solo básquet", icon:"#i-calendar" },
  smart: { label:"Smart", sub:"", icon:"#i-flame" }
};
