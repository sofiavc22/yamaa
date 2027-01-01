// Títulos y descripciones para buscadores, generados solo con datos registrados.
const names={'Meditación':'meditación','Restaurativo':'restaurativo','Yoga Aéreo':'yoga aéreo','Aero':'yoga aéreo','Yoga Suave':'yoga suave','Terapéutico':'yoga terapéutico','Infantil':'yoga infantil','Funcional':'yoga funcional','Holístico':'yoga holístico','Inversión':'inversiones','Biomecánica':'biomecánica','Pranayama':'pranayama','Breathwork':'breathwork','Sound Bath':'sound bath','Sound Healing':'sound healing','Yoga consciente':'yoga consciente'};
export const styleName=(style)=>names[style]||style;
export const listOf=(items)=>new Intl.ListFormat('es',{type:'conjunction'}).format(items);
export const pesos=(value)=>`$${value.toLocaleString('es-MX')} MXN`;
const TITLE=60, DESCRIPTION=158;

// El título de una ficha empieza por el nombre del estudio. No usa “yoga en [zona]”: esa búsqueda es de la página de zona.
export const studioTitle=(studio,city)=>{
  const named=(place)=>studio.name.toLowerCase().includes(place.toLowerCase());
  const detail=typeof studio.firstClassPrice==='number'?'clases y precio':'clases y contacto';
  const options=[
    !named(studio.zone)&&`${studio.name}, ${studio.zone}: ${detail} | Yamaa`,
    !named(city)&&`${studio.name}, ${city}: ${detail} | Yamaa`,
    `${studio.name}: ${detail} | Yamaa`,
    `${studio.name} | Yamaa`
  ].filter(Boolean);
  return options.find((title)=>title.length<=TITLE)||options.at(-1);
};

export const studioDescription=(studio,city)=>{
  const known=(studio.modalities||[]).filter((style)=>style!=='Yoga');
  const styles=[...((studio.modalities||[]).includes('Yoga')&&known.length?['yoga']:[]),...known].slice(0,4).map(styleName);
  const place=studio.name.toLowerCase().includes(studio.zone.toLowerCase())?city:`${studio.zone}, ${city}`;
  const start=styles.length?`${studio.name} en ${place}: clases de ${listOf(styles)}.`:`Clases de yoga en ${studio.name}, ${place}.`;
  const price=studio.firstClassDonation?'Primera visita por donativo.':typeof studio.firstClassPrice==='number'?`Tu primera vez por ${pesos(studio.firstClassPrice)}.`:'';
  const photos=(studio.images||[]).some((image)=>image.authorized);
  const endings=[
    photos&&known.length?'Ve fotos, tipos de yoga y otros estudios de la zona.':photos?'Ve fotos y otros estudios de la zona.':'Conoce su zona, cómo contactarlo y otros estudios de la zona.',
    photos?'Ve fotos y planea tu visita.':'Planea tu visita.'
  ];
  const base=[start,price].filter(Boolean).join(' ');
  const ending=endings.find((text)=>`${base} ${text}`.length<=DESCRIPTION);
  return ending?`${base} ${ending}`:base;
};
