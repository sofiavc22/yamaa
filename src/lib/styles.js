const normalize=(value)=>value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();

// Usa la misma coincidencia parcial que los filtros del listado.
export const stylesWithStudios=(styles,studios)=>styles.filter((style)=>studios.some((studio)=>normalize((studio.modalities||[]).join(' ')).includes(normalize(style))));
