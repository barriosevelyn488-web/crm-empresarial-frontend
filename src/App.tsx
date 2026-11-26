import { useState, type ReactElement } from 'react';
import { useQuery } from '@tanstack/react-query';
import {
  Activity,
  Award,
  Layers,
  Lock,
  Palette,
  Phone,
  RefreshCw,
  Server,
  ShieldCheck,
  WifiOff,
} from 'lucide-react';
import { GoalSemaphoreBadge } from './components/ui/GoalSemaphoreBadge';
import {
  ACHIEVEMENT_CATALOG,
  ACHIEVEMENT_CODES,
  AchievementCrest,
} from './design-system/AchievementCrests';
import { CRM_FEATURE_MODULES } from './features/registry';
import { ApiError, getApiBaseUrl, httpClient } from './services/http-client';
import { getSocketClient, getWsBaseUrl } from './services/socket-client';
import { formatCurrencyGTQ } from './utils/currency-gtq';
import { formatPhoneDisplay } from './utils/phone-gt';

interface BackendHealthPayload {
  readonly status?: string;
  readonly service?: string;
  readonly timestamp?: string;
}

const DAILY_QUOTA_GTQ = 50000;
const SIMULATION_PERCENTAGES = [30, 65, 85, 100] as const;

const TOKEN_SWATCHES = [
  { name: '--bg-canvas', hex: '#F8FAFC', usage: 'Lienzo general de aplicacion' },
  { name: '--bg-surface', hex: '#FFFFFF', usage: 'Tarjetas, tablas y paneles' },
  { name: '--text-primary', hex: '#0F172A', usage: 'Titulares y datos clave (17.8:1)' },
  { name: '--text-secondary', hex: '#334155', usage: 'Cuerpo de lectura (10.3:1)' },
  { name: '--text-muted', hex: '#475569', usage: 'Metadatos y etiquetas (7.5:1)' },
  { name: '--brand-primary', hex: '#1D4ED8', usage: 'Accion primaria y foco (6.7:1)' },
] as const;

export function App(): ReactElement {
  const [selectedPct, setSelectedPct] = useState<number>(85);

  const healthQuery = useQuery({
    queryKey: ['system', 'backend-health'],
    queryFn: () => httpClient.get<BackendHealthPayload>('/health'),
    retry: false,
    refetchOnWindowFocus: false,
  });

  const socketClient = getSocketClient();
  const simulatedCurrentGTQ = (DAILY_QUOTA_GTQ * selectedPct) / 100;
  const formattedSamplePhone = formatPhoneDisplay('+50255550192');

  const errorDetail =
    healthQuery.error instanceof ApiError
      ? `Respuesta HTTP ${healthQuery.error.status} (${healthQuery.error.code})`
      : 'Servidor API local aun no iniciado o sin respuesta en puerto 4000.';

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--bg-canvas)' }}>
      <a
        href="#contenido-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:px-4 focus:py-2 focus:text-sm focus:font-semibold"
        style={{
          backgroundColor: 'var(--brand-primary)',
          color: 'var(--text-on-brand)',
        }}
      >
        Saltar al contenido principal
      </a>

      <header
        className="border-b"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-6 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase" style={{ color: 'var(--brand-primary)' }}>
              <ShieldCheck size={16} strokeWidth={1.75} aria-hidden="true" />
              <span>Arquitectura N-Capas · Tier 1 Presentacion</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl" style={{ color: 'var(--text-primary)' }}>
              CRM Comercial Empresarial · Estado Fundacional D1-1
            </h1>
            <p className="max-w-3xl text-sm" style={{ color: 'var(--text-secondary)' }}>
              Verificacion en vivo del Design System WCAG 2.2 AA (cero emojis), triple codificacion cromatica, escudos vectoriales SVG y contratos de transporte seguro.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span
              className="inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium"
              style={{
                backgroundColor: 'var(--brand-subtle)',
                borderColor: 'var(--brand-border)',
                color: 'var(--brand-primary-active)',
              }}
            >
              <Lock size={14} strokeWidth={1.75} aria-hidden="true" />
              <span>HttpOnly + X-CSRF-Token</span>
            </span>
            <GoalSemaphoreBadge percentage={selectedPct} />
          </div>
        </div>
      </header>

      <main id="contenido-principal" className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
        {/* Panel 1: Estado de Salud del Backend y Transporte */}
        <section
          aria-labelledby="titulo-salud-backend"
          className="rounded-xl border p-6"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)',
            boxShadow: 'var(--shadow-card)',
          }}
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Server size={18} strokeWidth={1.75} style={{ color: 'var(--brand-primary)' }} aria-hidden="true" />
                <h2 id="titulo-salud-backend" className="text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>
                  Conexion de Salud con el Backend (Tier 2 API)
                </h2>
              </div>
              <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                Endpoint base configurado: <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs">{getApiBaseUrl()}/health</code> · Socket.IO (<code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs">{getWsBaseUrl()}</code>):{' '}
                <strong style={{ color: 'var(--text-secondary)' }}>
                  {socketClient.connected ? 'Conectado' : 'Desconectado por defecto (esperando ws-ticket)'}
                </strong>
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                void healthQuery.refetch();
              }}
              disabled={healthQuery.isFetching}
              className="focus-ring-double inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-colors disabled:opacity-60"
              style={{
                backgroundColor: 'var(--brand-primary)',
                color: 'var(--text-on-brand)',
              }}
            >
              <RefreshCw
                size={16}
                strokeWidth={1.75}
                className={healthQuery.isFetching ? 'animate-spin' : undefined}
                aria-hidden="true"
              />
              <span>{healthQuery.isFetching ? 'Verificando...' : 'Verificar conexion'}</span>
            </button>
          </div>

          <div
            className="mt-4 rounded-lg border p-4"
            style={{
              backgroundColor: 'var(--bg-subtle)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            {healthQuery.isLoading ? (
              <div className="flex items-center gap-2.5 text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
                <Activity size={16} strokeWidth={1.75} aria-hidden="true" />
                <span>Consultando estado del servicio API...</span>
              </div>
            ) : healthQuery.isSuccess ? (
              <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                <div className="flex items-center gap-2 font-semibold" style={{ color: 'var(--semaphore-optimo-fg)' }}>
                  <Activity size={16} strokeWidth={1.75} aria-hidden="true" />
                  <span>Backend operativo ({healthQuery.data.status ?? 'OK'})</span>
                </div>
                {healthQuery.data.timestamp ? (
                  <span className="tabular-nums text-xs" style={{ color: 'var(--text-muted)' }}>
                    Marca temporal: {healthQuery.data.timestamp}
                  </span>
                ) : null}
              </div>
            ) : (
              <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-2 text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                  <WifiOff size={16} strokeWidth={1.75} style={{ color: 'var(--semaphore-riesgo-fg)' }} aria-hidden="true" />
                  <span>Modo autonomo de verificacion UI (Backend en espera)</span>
                </div>
                <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
                  {errorDetail}
                </span>
              </div>
            )}
          </div>
        </section>

        {/* Panel 2: Semaforo Comercial Accesible + Tipografia Tabular GTQ */}
        <section
          aria-labelledby="titulo-semaforo-gtq"
          className="rounded-xl border p-6"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)',
            boxShadow: 'var(--shadow-card)',
          }}
        >
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 id="titulo-semaforo-gtq" className="text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>
                Semaforo Comercial Accesible (Triple Codificacion WCAG 2.2 AA) y Formato GTQ
              </h2>
              <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                Contraste verificado mayor o igual a 7.0:1, iconos diferenciados, patron de borde unico y cifras tabulares para Quetzales y telefonos.
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <article className="rounded-lg border p-4" style={{ borderColor: 'var(--border-subtle)' }}>
              <p className="text-xs font-semibold uppercase" style={{ color: 'var(--text-muted)' }}>
                Umbral Mayor o Igual a 80% · Borde Solido
              </p>
              <div className="mt-3">
                <GoalSemaphoreBadge percentage={85} />
              </div>
              <p className="mt-2 text-xs" style={{ color: 'var(--text-secondary)' }}>
                Icono <code>CheckCircle2</code> + contraste 9.21:1.
              </p>
            </article>

            <article className="rounded-lg border p-4" style={{ borderColor: 'var(--border-subtle)' }}>
              <p className="text-xs font-semibold uppercase" style={{ color: 'var(--text-muted)' }}>
                Umbral 50% a 79% · Borde Discontinuo
              </p>
              <div className="mt-3">
                <GoalSemaphoreBadge percentage={65} />
              </div>
              <p className="mt-2 text-xs" style={{ color: 'var(--text-secondary)' }}>
                Icono <code>AlertTriangle</code> + contraste 8.82:1.
              </p>
            </article>

            <article className="rounded-lg border p-4" style={{ borderColor: 'var(--border-subtle)' }}>
              <p className="text-xs font-semibold uppercase" style={{ color: 'var(--text-muted)' }}>
                Umbral Menor a 50% · Borde Doble
              </p>
              <div className="mt-3">
                <GoalSemaphoreBadge percentage={30} />
              </div>
              <p className="mt-2 text-xs" style={{ color: 'var(--text-secondary)' }}>
                Icono <code>OctagonAlert</code> + contraste 9.22:1.
              </p>
            </article>
          </div>

          <div
            className="mt-6 flex flex-col gap-4 rounded-lg border p-4 lg:flex-row lg:items-center lg:justify-between"
            style={{
              backgroundColor: 'var(--bg-subtle)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <div className="space-y-1">
              <p className="text-xs font-semibold uppercase" style={{ color: 'var(--text-muted)' }}>
                Simulador Interactivo de Meta Diaria (es-GT · .tabular-nums)
              </p>
              <div className="flex flex-wrap items-baseline gap-3">
                <span className="tabular-nums text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>
                  {formatCurrencyGTQ(simulatedCurrentGTQ)}
                </span>
                <span className="tabular-nums text-sm" style={{ color: 'var(--text-muted)' }}>
                  de {formatCurrencyGTQ(DAILY_QUOTA_GTQ)}
                </span>
                <span className="inline-flex items-center gap-1 tabular-nums text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
                  <Phone size={13} strokeWidth={1.75} aria-hidden="true" />
                  <span>Contacto muestra: {formattedSamplePhone}</span>
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Seleccionar porcentaje de prueba">
              {SIMULATION_PERCENTAGES.map((pct) => {
                const isSelected = selectedPct === pct;
                return (
                  <button
                    key={pct}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedPct(pct)}
                    className="focus-ring-double rounded-md border px-3 py-1.5 text-xs font-semibold tabular-nums transition-colors"
                    style={{
                      backgroundColor: isSelected ? 'var(--brand-primary)' : 'var(--bg-surface)',
                      color: isSelected ? 'var(--text-on-brand)' : 'var(--text-primary)',
                      borderColor: isSelected ? 'var(--brand-primary)' : 'var(--border-strong)',
                    }}
                  >
                    Simular {pct}%
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Panel 3: 5 Escudos Vectoriales SVG */}
        <section
          aria-labelledby="titulo-escudos-svg"
          className="rounded-xl border p-6"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)',
            boxShadow: 'var(--shadow-card)',
          }}
        >
          <div className="flex items-center gap-2">
            <Award size={18} strokeWidth={1.75} style={{ color: 'var(--brand-primary)' }} aria-hidden="true" />
            <h2 id="titulo-escudos-svg" className="text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>
              Sistema de Insignias Comerciales (5 Escudos SVG Vectoriales Accesibles)
            </h2>
          </div>
          <p className="mt-1 text-sm" style={{ color: 'var(--text-muted)' }}>
            Geometria vectorial pura con <code>role=&quot;img&quot;</code> y <code>aria-label</code> descriptivo sin depender de emojis del sistema operativo.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {ACHIEVEMENT_CODES.map((code) => {
              const item = ACHIEVEMENT_CATALOG[code];
              return (
                <article
                  key={code}
                  className="flex flex-col items-center rounded-lg border p-4 text-center"
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  <AchievementCrest code={code} size={60} />
                  <h3 className="mt-3 text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                    {item.title}
                  </h3>
                  <p className="mt-1 font-mono text-[11px]" style={{ color: 'var(--brand-primary)' }}>
                    {item.code}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                    {item.criteria}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        {/* Panel 4: Tokens CSS y 8 Modulos Verticales */}
        <div className="grid gap-8 lg:grid-cols-12">
          <section
            aria-labelledby="titulo-tokens-css"
            className="rounded-xl border p-6 lg:col-span-5"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              boxShadow: 'var(--shadow-card)',
            }}
          >
            <div className="flex items-center gap-2">
              <Palette size={18} strokeWidth={1.75} style={{ color: 'var(--brand-primary)' }} aria-hidden="true" />
              <h2 id="titulo-tokens-css" className="text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>
                Tokens Base Auditados
              </h2>
            </div>

            <ul className="mt-4 divide-y" style={{ borderColor: 'var(--border-subtle)' }}>
              {TOKEN_SWATCHES.map((token) => (
                <li key={token.name} className="flex items-center justify-between gap-3 py-3">
                  <div className="flex items-center gap-3">
                    <span
                      className="h-8 w-8 shrink-0 rounded-md border"
                      style={{
                        backgroundColor: token.hex,
                        borderColor: 'var(--border-strong)',
                      }}
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-mono text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
                        {token.name}
                      </p>
                      <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                        {token.usage}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-xs tabular-nums" style={{ color: 'var(--text-secondary)' }}>
                    {token.hex}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <section
            aria-labelledby="titulo-modulos-crm"
            className="rounded-xl border p-6 lg:col-span-7"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              boxShadow: 'var(--shadow-card)',
            }}
          >
            <div className="flex items-center gap-2">
              <Layers size={18} strokeWidth={1.75} style={{ color: 'var(--brand-primary)' }} aria-hidden="true" />
              <h2 id="titulo-modulos-crm" className="text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>
                Estructura Modular preparada en src/features/ (8 Dominios)
              </h2>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {CRM_FEATURE_MODULES.map((feature) => (
                <article
                  key={feature.id}
                  className="rounded-lg border p-3.5"
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold" style={{ color: 'var(--brand-primary)' }}>
                      {feature.id}
                    </span>
                    <span
                      className="rounded px-2 py-0.5 text-[11px] font-semibold"
                      style={{
                        backgroundColor: 'var(--bg-subtle)',
                        color: 'var(--text-secondary)',
                      }}
                    >
                      {feature.roleScope}
                    </span>
                  </div>
                  <h3 className="mt-1.5 text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                    {feature.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                    {feature.summary}
                  </p>
                </article>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

export default App;
