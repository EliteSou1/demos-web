(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const t of document.querySelectorAll('link[rel="modulepreload"]'))r(t);new MutationObserver(t=>{for(const s of t)if(s.type==="childList")for(const d of s.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&r(d)}).observe(document,{childList:!0,subtree:!0});function a(t){const s={};return t.integrity&&(s.integrity=t.integrity),t.referrerPolicy&&(s.referrerPolicy=t.referrerPolicy),t.crossOrigin==="use-credentials"?s.credentials="include":t.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function r(t){if(t.ep)return;t.ep=!0;const s=a(t);fetch(t.href,s)}})();const R=["Patek Philippe","Omega","Longines","Vacheron Constantin","Rolex / Tudor","Jaeger-LeCoultre","Zenith","Universal Genève","Cyma / Tissot","Reloj de Bolsillo (Anónimo / Sin marca)"],l={estadoActual:"normal",fotosSubidas:[],ultimaSolicitud:null},f=document.getElementById("contenedor-evaluacion-dinamica");function A(){const e=new URLSearchParams(window.location.search).get("estado");return e==="loading"||e==="empty"||e==="error"||e==="success"?e:"normal"}function c(o,e=!0){if(l.estadoActual=o,e){const a=new URL(window.location.href);o==="normal"?a.searchParams.delete("estado"):a.searchParams.set("estado",o),window.history.pushState({},"",a.toString())}q(o),B()}function q(o){document.querySelectorAll(".btn-estado-tag").forEach(a=>{a.dataset.estado===o?(a.classList.add("activo"),a.setAttribute("aria-pressed","true")):(a.classList.remove("activo"),a.setAttribute("aria-pressed","false"))})}function B(){if(f)switch(l.estadoActual){case"loading":I(f);break;case"empty":S(f);break;case"error":j(f);break;case"success":C(f);break;case"normal":default:z(f);break}}function I(o){o.innerHTML=`
    <div class="contenedor-estado" role="status" aria-busy="true" aria-label="Cargando banco de evaluación">
      <div class="skeleton-box skeleton-linea" style="width: 45%; height: 2rem;"></div>
      <div class="skeleton-box skeleton-linea" style="width: 70%; margin-top: 0.5rem;"></div>
      <div class="skeleton-grid">
        <div class="skeleton-box skeleton-bloque"></div>
        <div class="skeleton-box skeleton-bloque"></div>
      </div>
      <div class="skeleton-box skeleton-bloque" style="margin-top: 1rem; height: 160px;"></div>
      <p style="font-family: var(--fuente-mono); font-size: 0.85rem; color: var(--oro-laton); margin-top: 1rem;">
        SINCRONIZANDO PROTOCOLO CON EL BANCO DE CALIBRACIÓN...
      </p>
    </div>
  `}function S(o){var e;o.innerHTML=`
    <div class="contenedor-estado" role="region" aria-label="Bandeja de evaluaciones vacía">
      <div class="estado-icono" aria-hidden="true">⏱</div>
      <h2 class="estado-titulo">Banco de Evaluación Disponible</h2>
      <p class="estado-mensaje">
        Actualmente no hay ninguna orden de diagnóstico asignada a su terminal. Puede iniciar el registro pericial de su reloj mecánico para ingresar en la lista de admisión.
      </p>
      <button type="button" class="btn-orden-ingreso" id="btn-iniciar-orden" style="max-width: 320px; margin-top: 1rem;">
        Comenzar Evaluación
      </button>
    </div>
  `,(e=document.getElementById("btn-iniciar-orden"))==null||e.addEventListener("click",()=>{c("normal")})}function j(o){var e,a;o.innerHTML=`
    <div class="contenedor-estado" role="alert" aria-label="Error de conexión con el banco">
      <div class="estado-icono error" aria-hidden="true">⚠</div>
      <div class="estado-error-codigo">ERR_TELEMETRIA_HORO_408: TIMEOUT DE BANCO</div>
      <h2 class="estado-titulo">Interrupción en la Recepción</h2>
      <p class="estado-mensaje">
        No se pudo certificar el ingreso de la ficha técnica al registro del taller. La telemetría no respondió dentro de los 300ms de tolerancia.
      </p>
      <div style="display: flex; gap: 1rem; flex-wrap: wrap; justify-content: center; margin-top: 1rem;">
        <button type="button" class="btn-orden-ingreso" id="btn-reintentar" style="width: auto; padding: 0.8rem 1.5rem;">
          Reintentar Envío
        </button>
        <button type="button" class="btn-accion-secundaria" id="btn-volver-formulario">
          Editar Datos
        </button>
      </div>
    </div>
  `,(e=document.getElementById("btn-reintentar"))==null||e.addEventListener("click",()=>{c("loading"),setTimeout(()=>{c("normal")},1200)}),(a=document.getElementById("btn-volver-formulario"))==null||a.addEventListener("click",()=>{c("normal")})}function C(o){var d;const e=l.ultimaSolicitud,a="ORD-2026-VMF-"+Math.floor(1e3+Math.random()*9e3),r=e?e.marca:"Patek Philippe Calibre 12-400",t=e?e.anioAprox:"c. 1952",s=e?e.contactoEmail:"contacto@propietario.ch";o.innerHTML=`
    <div class="contenedor-estado" role="region" aria-label="Orden confirmada">
      <div class="estado-icono exito" aria-hidden="true">✓</div>
      <div class="numero-registro">ORDEN EMITIDA: ${a}</div>
      <h2 class="estado-titulo">Ficha Pericial Registrada</h2>
      <p class="estado-mensaje">
        Hemos abierto el expediente técnico en nuestro banco de trabajo. Un maestro relojero revisará la información y fotografías remitidas antes de solicitar la recepción física de la pieza.
      </p>

      <dl class="hoja-resumen-exito">
        <dt>Pieza Declarada</dt>
        <dd>${h(r)} (${h(t)})</dd>
        
        <dt>Canal de Respuesta y Triaje</dt>
        <dd>${h(s)}</dd>
        
        <dt>Plazo de Evaluación Preliminar</dt>
        <dd>24 a 48 horas laborables (inspección de calibre bajo lupa x10)</dd>
        
        <dt>Preservación de Pátina</dt>
        <dd>Activa bajo compromiso deontológico de conservación.</dd>
      </dl>

      <div style="margin-top: 1.5rem;">
        <button type="button" class="btn-accion-secundaria" id="btn-nueva-orden">
          Registrar Otra Pieza
        </button>
      </div>
    </div>
  `,(d=document.getElementById("btn-nueva-orden"))==null||d.addEventListener("click",()=>{l.fotosSubidas=[],l.ultimaSolicitud=null,c("normal")})}function z(o){const e=R.map(a=>`<option value="${a}"></option>`).join("");o.innerHTML=`
    <header class="hoja-evaluacion-header">
      <div>
        <span class="taller-subtitulo">FICHA DE EVALUACIÓN PRELIMINAR</span>
        <h2>Solicitud de Diagnóstico y Restauración</h2>
      </div>
      <div class="numero-registro" aria-label="Número provisional de registro">
        FOLIO PROV: REG-${new Date().getFullYear()}-094
      </div>
    </header>

    <form id="form-evaluacion" novalidate aria-label="Formulario de evaluación de reloj">
      
      <!-- Bloque 1: Identificación de la Pieza -->
      <fieldset class="fieldset-tecnico">
        <legend class="legend-tecnico">1. Identificación y Época del Calibre</legend>
        
        <div class="campo-fila dos-cols">
          <div class="campo-control">
            <label class="campo-label" for="campo-marca">
              Marca o Inscripción en Esfera / Puente *
            </label>
            <input 
              type="text" 
              id="campo-marca" 
              name="marca" 
              class="input-texto" 
              list="lista-marcas" 
              placeholder="Ej. Omega, Longines, Universal Genève..." 
              required 
              aria-required="true"
            />
            <datalist id="lista-marcas">
              ${e}
            </datalist>
            <span class="campo-ayuda">Si no tiene firma visible, indique "Sin marca / Anónimo"</span>
          </div>

          <div class="campo-control">
            <label class="campo-label" for="campo-anio">
              Año Aproximado o Década Estimada *
            </label>
            <input 
              type="text" 
              id="campo-anio" 
              name="anioAprox" 
              class="input-texto" 
              placeholder="Ej. c. 1920, años 40, principios s. XX" 
              required 
              aria-required="true"
            />
            <span class="campo-ayuda">Puede ser aproximado según testimonios familiares</span>
          </div>
        </div>

        <div class="campo-fila dos-cols" style="margin-top: 1rem;">
          <div class="campo-control">
            <label class="campo-label" for="campo-tipo">Tipo de Arquitectura Horológica</label>
            <select id="campo-tipo" name="tipo" class="select-tecnico">
              <option value="bolsillo">Reloj de Bolsillo (Lépine / Saboneta)</option>
              <option value="pulsera-manual">Reloj de Pulsera (Cuerda manual)</option>
              <option value="automatico-vintage">Reloj Automático Histórico (Bumper / Rotor)</option>
              <option value="cronografo">Cronógrafo Mecánico de época</option>
              <option value="soneria-repeticion">Repetición / Sonería / Complicación</option>
              <option value="otro">Otro mecanismo / No determinado</option>
            </select>
          </div>

          <div class="campo-control">
            <label class="campo-label" for="campo-origen">Vínculo con la Pieza</label>
            <select id="campo-origen" name="origenPieza" class="select-tecnico">
              <option value="herencia">Herencia familiar directa (padres, abuelos)</option>
              <option value="coleccion">Pieza de colección / Adquisición histórica</option>
              <option value="reciente">Hallazgo o custodia para terceros</option>
            </select>
          </div>
        </div>
      </fieldset>

      <!-- Bloque 2: Síntomas y Diagnóstico Preliminar -->
      <fieldset class="fieldset-tecnico">
        <legend class="legend-tecnico">2. Diagnóstico Funcional: ¿Qué le pasa al reloj?</legend>
        
        <p style="font-size: 0.85rem; color: var(--texto-secundario); margin-bottom: 0.5rem;">
          Seleccione las anomalías mecánicas detectadas al tacto o a la vista:
        </p>

        <div class="selector-sintomas" role="group" aria-label="Selección de síntomas mecánicos">
          <label class="opcion-sintoma" for="sintoma-cuerda">
            <input type="checkbox" id="sintoma-cuerda" name="sintomas" value="cuerda-bloqueada" />
            <div class="sintoma-texto">
              <span class="sintoma-titulo">Cuerda trabada / Corona no gira</span>
              <span class="sintoma-desc">Resorte motor bloqueado al tope o muelle roto.</span>
            </div>
          </label>

          <label class="opcion-sintoma" for="sintoma-parado">
            <input type="checkbox" id="sintoma-parado" name="sintomas" value="parado-completo" />
            <div class="sintoma-texto">
              <span class="sintoma-titulo">Parado por completo</span>
              <span class="sintoma-desc">El volante no oscila ni al mover la caja suavemente.</span>
            </div>
          </label>

          <label class="opcion-sintoma" for="sintoma-desviacion">
            <input type="checkbox" id="sintoma-desviacion" name="sintomas" value="desviacion-tiempo" />
            <div class="sintoma-texto">
              <span class="sintoma-titulo">Marcha errática / Desvío severo</span>
              <span class="sintoma-desc">Adelanta o atrasa más de 5 a 30 minutos al día.</span>
            </div>
          </label>

          <label class="opcion-sintoma" for="sintoma-danio">
            <input type="checkbox" id="sintoma-danio" name="sintomas" value="danio-esfera-cristal" />
            <div class="sintoma-texto">
              <span class="sintoma-titulo">Cristal quebrado / Falta de agujas</span>
              <span class="sintoma-desc">Plexiglás roto, faltan saetas o esfera suelta.</span>
            </div>
          </label>

          <label class="opcion-sintoma" for="sintoma-humedad">
            <input type="checkbox" id="sintoma-humedad" name="sintomas" value="humedad-oxido" />
            <div class="sintoma-texto">
              <span class="sintoma-titulo">Humedad / Rastros de corrosión</span>
              <span class="sintoma-desc">Óxido visible en manecillas o condensación interna.</span>
            </div>
          </label>

          <label class="opcion-sintoma" for="sintoma-revision">
            <input type="checkbox" id="sintoma-revision" name="sintomas" value="revision-preservacion" />
            <div class="sintoma-texto">
              <span class="sintoma-titulo">Mantenimiento preventivo</span>
              <span class="sintoma-desc">Funciona pero lleva más de 5 años sin lubricación.</span>
            </div>
          </label>
        </div>

        <div class="campo-control" style="margin-top: 1.25rem;">
          <label class="campo-label" for="campo-descripcion">
            Descripción detallada del comportamiento *
          </label>
          <textarea 
            id="campo-descripcion" 
            name="descripcionFallo" 
            class="textarea-tecnico" 
            placeholder="Describa cómo ocurrió el fallo, si escuchó algún ruido interior, cuánto tiempo estuvo guardado y cualquier antecedente relevante..." 
            required 
            aria-required="true"
          ></textarea>
        </div>
      </fieldset>

      <!-- Bloque 3: Documentación Fotográfica -->
      <fieldset class="fieldset-tecnico">
        <legend class="legend-tecnico">3. Inspección Visual: Fotografías de la Pieza</legend>
        
        <p style="font-size: 0.85rem; color: var(--texto-secundario); margin-bottom: 0.75rem;">
          Fotografíe la esfera frontal, la tapa trasera y el calibre interno (únicamente si ya está abierto; no fuerce tapas a presión).
        </p>

        <div class="zona-fotografica" id="zona-drop-fotos" role="button" tabindex="0" aria-label="Subir fotografías del reloj">
          <input type="file" id="input-archivo-fotos" accept="image/*" multiple style="display: none;" />
          <div class="zona-fotografica-icono" aria-hidden="true">📷</div>
          <div class="zona-fotografica-texto">Haga clic para seleccionar o arrastre fotografías aquí</div>
          <div class="zona-fotografica-subtexto">Formatos admitidos: JPG, PNG, WEBP (hasta 10 MB por archivo)</div>
        </div>

        <div class="galeria-previsualizacion" id="galeria-fotos" aria-live="polite" aria-label="Fotos cargadas">
          <!-- Miniaturas cargadas dinámicamente -->
        </div>
      </fieldset>

      <!-- Bloque 4: Datos del Depositante -->
      <fieldset class="fieldset-tecnico">
        <legend class="legend-tecnico">4. Datos del Propietario o Custodio</legend>
        
        <div class="campo-fila dos-cols">
          <div class="campo-control">
            <label class="campo-label" for="campo-nombre">Nombre Completo *</label>
            <input type="text" id="campo-nombre" name="contactoNombre" class="input-texto" placeholder="Nombre y apellidos" required aria-required="true" />
          </div>

          <div class="campo-control">
            <label class="campo-label" for="campo-email">Correo Electrónico de Notificación *</label>
            <input type="email" id="campo-email" name="contactoEmail" class="input-texto" placeholder="correo@ejemplo.com" required aria-required="true" />
          </div>
        </div>

        <div class="campo-fila dos-cols" style="margin-top: 1rem;">
          <div class="campo-control">
            <label class="campo-label" for="campo-telefono">Teléfono / WhatsApp *</label>
            <input type="tel" id="campo-telefono" name="contactoTelefono" class="input-texto" placeholder="+34 600 000 000" required aria-required="true" />
          </div>

          <div class="campo-control">
            <label class="campo-label" for="campo-ciudad">Ciudad de Residencia o Envío</label>
            <input type="text" id="campo-ciudad" class="input-texto" placeholder="Ej. Madrid, Barcelona, Ginebra..." />
          </div>
        </div>
      </fieldset>

      <!-- Compromiso Deontológico de Pátina -->
      <label class="casilla-patina" for="campo-preservar">
        <input type="checkbox" id="campo-preservar" name="preservarPatina" checked />
        <span class="casilla-patina-texto">
          <strong>Compromiso Ético de Restauración:</strong> Solicito preservar la pátina histórica de la esfera y caja. El taller no pulirá cantos originales ni alterará la fornitura auténtica sin confirmación expresa de presupuesto y hoja de ruta.
        </span>
      </label>

      <!-- Mensaje de Validación Accesible -->
      <div id="mensaje-validacion" role="alert" style="display: none; color: var(--rubi-pivote); font-family: var(--fuente-mono); font-size: 0.82rem; margin-bottom: 1rem;"></div>

      <!-- Botón de Envío -->
      <button type="submit" class="btn-orden-ingreso" id="btn-enviar-orden">
        <span>Transmitir Ficha de Evaluación a Banco</span>
        <span aria-hidden="true">→</span>
      </button>

    </form>
  `,D()}function D(){const o=document.getElementById("form-evaluacion"),e=document.getElementById("zona-drop-fotos"),a=document.getElementById("input-archivo-fotos"),r=document.getElementById("galeria-fotos"),t=document.getElementById("mensaje-validacion");document.querySelectorAll('input[name="sintomas"]').forEach(i=>{i.addEventListener("change",()=>{const n=i.closest(".opcion-sintoma");i.checked?n==null||n.classList.add("seleccionado"):n==null||n.classList.remove("seleccionado")})}),e&&a&&(e.addEventListener("click",()=>a.click()),e.addEventListener("keydown",i=>{(i.key==="Enter"||i.key===" ")&&(i.preventDefault(),a.click())}),e.addEventListener("dragover",i=>{i.preventDefault(),e.classList.add("dragover")}),e.addEventListener("dragleave",()=>{e.classList.remove("dragover")}),e.addEventListener("drop",i=>{i.preventDefault(),e.classList.remove("dragover"),i.dataTransfer&&i.dataTransfer.files&&d(i.dataTransfer.files)}),a.addEventListener("change",()=>{a.files&&d(a.files)}));function d(i){Array.from(i).forEach(n=>{if(n.type.startsWith("image/")){const m=new FileReader;m.onload=u=>{var v;const p=(v=u.target)==null?void 0:v.result;typeof p=="string"&&(l.fotosSubidas.push(p),E())},m.readAsDataURL(n)}})}function E(){r&&(r.innerHTML=l.fotosSubidas.map((i,n)=>`
        <div class="item-previsualizacion">
          <img src="${i}" alt="Fotografía ${n+1} de la pieza" />
          <button type="button" class="btn-quitar-foto" data-index="${n}" aria-label="Eliminar fotografía ${n+1}">✕</button>
        </div>
      `).join(""),r.querySelectorAll(".btn-quitar-foto").forEach(i=>{i.addEventListener("click",n=>{const m=n.currentTarget,u=parseInt(m.dataset.index||"0",10);l.fotosSubidas.splice(u,1),E()})}))}o&&o.addEventListener("submit",i=>{i.preventDefault();const n=document.getElementById("campo-marca"),m=document.getElementById("campo-anio"),u=document.getElementById("campo-descripcion"),p=document.getElementById("campo-nombre"),v=document.getElementById("campo-email"),b=document.getElementById("campo-telefono"),g=document.getElementById("campo-tipo"),y=document.getElementById("campo-origen"),x=document.getElementById("campo-preservar");if(!(n!=null&&n.value.trim())||!(m!=null&&m.value.trim())||!(u!=null&&u.value.trim())||!(p!=null&&p.value.trim())||!(v!=null&&v.value.trim())||!(b!=null&&b.value.trim())){t&&(t.textContent="Por favor complete todos los campos marcados con (*) requeridos para la apertura de expediente.",t.style.display="block");return}t&&(t.style.display="none");const L=[];document.querySelectorAll('input[name="sintomas"]:checked').forEach(k=>{L.push(k.value)});const P={marca:n.value.trim(),anioAprox:m.value.trim(),tipo:(g==null?void 0:g.value)||"bolsillo",sintomas:L,descripcionFallo:u.value.trim(),origenPieza:(y==null?void 0:y.value)||"herencia",contactoNombre:p.value.trim(),contactoEmail:v.value.trim(),contactoTelefono:b.value.trim(),preservarPatina:x?x.checked:!0,fotosCount:l.fotosSubidas.length};l.ultimaSolicitud=P,c("loading"),setTimeout(()=>{c("success")},700)})}window.addEventListener("popstate",()=>{const o=A();c(o,!1)});document.addEventListener("DOMContentLoaded",()=>{document.querySelectorAll(".btn-estado-tag").forEach(a=>{a.addEventListener("click",()=>{const r=a.dataset.estado;r&&c(r)})});const e=A();c(e,!1)});function h(o){const e=document.createElement("div");return e.textContent=o,e.innerHTML}
