import { useEffect, useRef, useState } from 'react'

// Leaflet se carga desde CDN en index.html
declare const L: any

export interface PuntoFinca {
  id: string
  nombre: string
  tipo: 'potrero' | 'corral' | 'bodega' | 'agua' | 'oficina' | 'maquinaria' | 'personal'
  lat: number
  lng: number
  estado?: 'bueno' | 'regular' | 'malo'
  descripcion?: string
  clicable?: boolean
}

interface MapaFincaProps {
  puntos?: PuntoFinca[]
  onPuntoClick?: (punto: PuntoFinca) => void
  altura?: string
  className?: string
  modo?: 'lectura' | 'edicion'  // edicion permite arrastrar iconos
}

// Finca "El Porvenir" — coordenadas centrales (Meta, Colombia)
const CENTRO_FINCA = { lat: 3.8502, lng: -73.0333 }

const ICONOS_TIPO: Record<PuntoFinca['tipo'], string> = {
  potrero:   '🌿',
  corral:    '🐄',
  bodega:    '🏚️',
  agua:      '💧',
  oficina:   '📋',
  maquinaria:'🚜',
  personal:  '👷',
}

const COLORES_ESTADO: Record<string, string> = {
  bueno:   '#3B6D11',
  regular: '#854F0B',
  malo:    '#A32D2D',
}

// Puntos por defecto de la finca El Porvenir
const PUNTOS_DEFAULT: PuntoFinca[] = [
  { id: 'p1', nombre: 'Potrero La Esperanza', tipo: 'potrero',   lat: 3.852,  lng: -73.031, estado: 'malo',    descripcion: 'Pasto amarillento, suelo desnudo', clicable: true },
  { id: 'p2', nombre: 'Potrero El Recuerdo',  tipo: 'potrero',   lat: 3.849,  lng: -73.036, estado: 'regular', descripcion: 'Pasto en recuperación',            clicable: true },
  { id: 'p3', nombre: 'Potrero La Palma',     tipo: 'potrero',   lat: 3.853,  lng: -73.037, estado: 'bueno',   descripcion: 'Buen estado forrajero',            clicable: true },
  { id: 'c1', nombre: 'Corral de manejo',     tipo: 'corral',    lat: 3.850,  lng: -73.033, estado: 'malo',    descripcion: 'Tablas rotas, sin báscula',        clicable: true },
  { id: 'a1', nombre: 'Bebedero principal',   tipo: 'agua',      lat: 3.851,  lng: -73.035, estado: 'malo',    descripcion: 'Agua verde, oxidado',              clicable: true },
  { id: 'a2', nombre: 'Fuente natural',       tipo: 'agua',      lat: 3.848,  lng: -73.034, estado: 'bueno',   descripcion: 'Quebrada limpia',                  clicable: true },
  { id: 'b1', nombre: 'Bodega de insumos',    tipo: 'bodega',    lat: 3.850,  lng: -73.032, estado: 'regular', descripcion: 'Sin ventilación adecuada',         clicable: true },
  { id: 'o1', nombre: 'Oficina',              tipo: 'oficina',   lat: 3.8505, lng: -73.0325,estado: 'malo',    descripcion: 'Registros en desorden',            clicable: true },
]

export default function MapaFinca({
  puntos = PUNTOS_DEFAULT,
  onPuntoClick,
  altura = '400px',
  className = '',
  modo = 'lectura',
}: MapaFincaProps) {
  const mapRef      = useRef<any>(null)
  const contenedor  = useRef<HTMLDivElement>(null)
  const [puntоSel, setPuntoSel] = useState<PuntoFinca | null>(null)

  useEffect(() => {
    if (!contenedor.current || mapRef.current) return
    if (typeof L === 'undefined') return

    // Inicializar mapa
    const map = L.map(contenedor.current, {
      center: [CENTRO_FINCA.lat, CENTRO_FINCA.lng],
      zoom: 15,
      zoomControl: true,
    })

    // Capa base OpenStreetMap
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap | LVOGS-SENA',
      maxZoom: 19,
    }).addTo(map)

    // Agregar marcadores
    puntos.forEach(punto => {
      const color  = COLORES_ESTADO[punto.estado ?? 'bueno']
      const emoji  = ICONOS_TIPO[punto.tipo]

      const icono = L.divIcon({
        html: `<div style="
          background:white;
          border:2px solid ${color};
          border-radius:50%;
          width:36px;height:36px;
          display:flex;align-items:center;justify-content:center;
          font-size:18px;
          box-shadow:0 2px 6px rgba(0,0,0,0.2);
          cursor:${punto.clicable ? 'pointer' : 'default'};
        ">${emoji}</div>`,
        className: '',
        iconSize: [36, 36],
        iconAnchor: [18, 18],
      })

      const marker = L.marker([punto.lat, punto.lng], { icon: icono }).addTo(map)

      if (punto.clicable) {
        marker.on('click', () => {
          setPuntoSel(punto)
          onPuntoClick?.(punto)
        })
      }

      // Popup con info
      marker.bindTooltip(`
        <strong>${punto.nombre}</strong><br>
        <span style="color:${color}">${punto.estado ?? ''}</span>
        ${punto.descripcion ? `<br><small>${punto.descripcion}</small>` : ''}
      `, { permanent: false, direction: 'top' })
    })

    mapRef.current = map
    return () => { map.remove(); mapRef.current = null }
  }, [])

  return (
    <div className={`relative ${className}`}>
      {/* Leyenda */}
      <div className="absolute top-2 right-2 z-[1000] bg-white border border-gray-200
                      rounded-lg p-2 shadow-card text-xs">
        <p className="font-medium text-gray-700 mb-1">Estado</p>
        {Object.entries(COLORES_ESTADO).map(([estado, color]) => (
          <div key={estado} className="flex items-center gap-1.5 mb-0.5">
            <div className="w-2.5 h-2.5 rounded-full" style={{ background: color }} />
            <span className="capitalize text-lvogs-gris">{estado}</span>
          </div>
        ))}
      </div>

      {/* Contenedor del mapa */}
      <div
        ref={contenedor}
        style={{ height: altura, zIndex: 0 }}
        className="w-full rounded-xl border border-gray-200 overflow-hidden"
      />

      {/* Panel de detalle del punto seleccionado */}
      {puntоSel && (
        <div className="mt-3 card p-4 animate-fade-in">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-2">
              <span className="text-2xl">{ICONOS_TIPO[puntоSel.tipo]}</span>
              <div>
                <h4 className="font-semibold text-sm text-gray-800">{puntоSel.nombre}</h4>
                <p className="text-xs text-lvogs-gris">{puntоSel.descripcion}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {puntоSel.estado && (
                <span
                  className="badge text-white text-xs"
                  style={{ background: COLORES_ESTADO[puntоSel.estado] }}
                >
                  {puntоSel.estado}
                </span>
              )}
              <button
                onClick={() => setPuntoSel(null)}
                className="text-lvogs-gris hover:text-gray-600 text-lg leading-none"
                aria-label="Cerrar"
              >
                ×
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
