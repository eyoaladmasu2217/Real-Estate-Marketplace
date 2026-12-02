import { useEffect, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { Circle, MapContainer, Marker, Popup, TileLayer, useMap } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { formatPrice, formatPriceShort } from '../lib/format'

const ADDIS_CENTER = [9.015, 38.79]

function Recenter({ lat, lng, zoom, trigger }) {
  const map = useMap()

  useEffect(() => {
    if (typeof lat !== 'number' || typeof lng !== 'number') return
    map.flyTo([lat, lng], zoom, { duration: 0.8 })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lat, lng, zoom, trigger])

  return null
}

function pinIcon(property, active) {
  const classes = [
    'betach-pin__body',
    active ? 'is-active' : '',
    property.status === 'For Rent' ? 'is-rent' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return L.divIcon({
    className: 'betach-pin',
    html: `<div class="${classes}">ETB ${formatPriceShort(property)}</div>`,
    iconSize: [0, 0],
    iconAnchor: [0, 0],
  })
}

export default function PropertyMap({
  properties,
  focus,
  selectedId,
  zoom = 12,
  height = 440,
  className,
  showRadius = false,
}) {
  const center = useMemo(() => {
    if (focus?.lat) return [focus.lat, focus.lng]
    return ADDIS_CENTER
  }, [focus?.lat, focus?.lng])

  return (
    <div
      className={className}
      style={{ height }}
      role="application"
      aria-label="Map of properties in Addis Ababa"
    >
      <MapContainer
        center={center}
        zoom={zoom}
        scrollWheelZoom={false}
        className="h-full w-full rounded-2xl"
        attributionControl
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <Recenter
          lat={focus?.lat}
          lng={focus?.lng}
          zoom={zoom}
          trigger={focus?.lat ? `${focus.lat}-${focus.lng}` : 'all'}
        />

        {focus && showRadius ? (
          <Circle
            center={[focus.lat, focus.lng]}
            radius={900}
            pathOptions={{
              color: '#0d9668',
              fillColor: '#10b981',
              fillOpacity: 0.08,
              weight: 1.5,
              dashArray: '6 6',
            }}
          />
        ) : null}

        {properties.map((property) => (
          <Marker
            key={property.id}
            position={[property.location.lat, property.location.lng]}
            icon={pinIcon(property, selectedId === property.id)}
          >
            <Popup>
              <div className="overflow-hidden bg-white">
                <img
                  src={property.images[0]}
                  alt={property.title}
                  className="h-24 w-full object-cover"
                  loading="lazy"
                />
                <div className="p-3">
                  <p className="font-display text-sm font-bold text-ink-950">
                    {formatPrice(property)}
                  </p>
                  <p className="mt-0.5 line-clamp-1 text-[11px] font-medium text-ink-700">
                    {property.title}
                  </p>
                  <p className="mt-0.5 text-[10px] text-ink-500">
                    {property.location.area} · {property.bedrooms} bed · {property.bathrooms} bath ·{' '}
                    {property.area} m²
                  </p>
                  <Link
                    to={`/property/${property.id}`}
                    className="mt-2 inline-flex text-[11px] font-semibold text-brand-700 hover:text-brand-800"
                  >
                    View home & 3D tour →
                  </Link>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  )
}
