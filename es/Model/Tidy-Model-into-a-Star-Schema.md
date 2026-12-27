---
source: ac9ff57406
title: Ordenar el modelo en un esquema en estrella
description: Con Ordenar el modelo como esquema en estrella se quitan los roles semánticos que contradicen el papel deducido de cada tabla; valide el resultado antes de guardar.
---

# Ordenar el modelo en un esquema en estrella

**Ordenar el modelo como esquema en estrella** examina las cardinalidades de las relaciones y los objetos semánticos del modelo, deduce qué papel tiene cada tabla en un esquema en estrella y propone quitar los roles semánticos que lo contradicen.

Su alcance es limitado a propósito:

- De una tabla que parece de hechos puede quitar una dimensión.
- De una tabla que parece de dimensión puede quitar un grupo de medidas.
- Las tablas para las que no propone nada quedan como están.

No crea ni modifica relaciones, no cambia las claves de unión, no añade tablas, no reorganiza el lienzo ni modifica los datos de origen.

## Antes de ordenar el modelo

Compruebe primero todas las relaciones que intervienen. La función toma las casillas **Los valores clave son únicos** y las cardinalidades **1** y **N** tal como están; no vuelve a comprobar en la fuente de datos si las claves son únicas.

Revise además:

- Qué tablas deben aportar dimensiones.
- Qué tablas deben aportar grupos de medidas.
- Las medidas vinculadas a métricas empresariales.
- Las medidas calculadas que dependen de medidas que podrían quitarse.
- Los ajustes de tiempo actuales, tanto los del modelo como los de cada medida.

## Revisar la vista previa y aplicarla

1. Haga clic en **Ordenar el modelo como esquema en estrella** en el modelador.
2. Revise en la vista previa todo lo que se propone quitar. Puede incluir el último grupo de medidas o la última dimensión de una tabla.
3. Revise **Sin cambios**. En esa sección están las tablas para las que no se propone quitar nada; puede haber tanto tablas que ya eran correctas como tablas cuyo rol no se pudo deducir.
4. Si algún rol propuesto es incorrecto, haga clic en **Cancelar**, corrija la cardinalidad de la relación o el diseño semántico y vuelva a empezar.
5. Confirme solo si está de acuerdo con todo lo que se va a quitar.

<div align="left"><img src="./images/analysis-model-star-schema-preview.png" alt="Vista previa de Ordenar el modelo como esquema en estrella con los roles semánticos que se propone quitar y las tablas sin cambios" width="60%" /></div>

## Validar el resultado antes de guardar

Después de aplicar los cambios:

1. Compruebe las dimensiones, los grupos de medidas, las medidas y las medidas calculadas que quedan.
2. Revise la **Dimensión temporal predeterminada** del modelo y el **Campo de tiempo predeterminado** de cada medida.
3. Abra **Vinculaciones de métricas** y compruebe las métricas empresariales asociadas a las medidas quitadas.
4. Resuelva los problemas pertinentes de **Diagnóstico del modelo**.
5. Valide totales y rutas de exploración representativos, y guarde el modelo.

Cuando una medida quitada está vinculada a la biblioteca de métricas, el modelador solicita que se desvincule, y esa solicitud puede fallar aunque el cambio en el editor se haya hecho. El registro de métricas va aparte del historial del editor: **Ctrl+Z** recupera el borrador del modelo, pero no la vinculación externa con la biblioteca de métricas. Revise siempre **Vinculaciones de métricas** después de ordenar el modelo o de deshacer el cambio.

## Cuándo no usar esta función

No la use como paso automático de diseño con un esquema sin comprobar. No puede saber si las claves de unión son correctas, resolver un diseño de muchos a muchos intencionado ni decidir qué medidas y dimensiones necesitan los usuarios. Modele esos casos de forma expresa y apóyese en el diagnóstico y en la validación de los resultados.

## Temas relacionados

- [Relacionar las tablas](/documentation/Model/Establishing-Table-Relationships/)
- [Relaciones avanzadas](/documentation/Model/Advanced-Relationship-Modeling/)
- [Semántica de tiempo y ajustes predeterminados](/documentation/Model/Time-Dimensions-and-Time-Intelligence/)
- [Diagnóstico del modelo](/documentation/Model/Model-Diagnostics/)
